import { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { AudioStreamer, float32ArrayToBase64 } from '../utils/audioUtils';

export function useLiveAPI(videoRef: React.RefObject<HTMLVideoElement>) {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [transcript, setTranscript] = useState('');
  const sessionPromiseRef = useRef<Promise<any> | null>(null);
  const audioStreamerRef = useRef<AudioStreamer | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const videoIntervalRef = useRef<number | null>(null);
  const connectionTimeoutRef = useRef<number | null>(null);

  const disconnect = useCallback(() => {
    if (connectionTimeoutRef.current) {
      clearTimeout(connectionTimeoutRef.current);
      connectionTimeoutRef.current = null;
    }
    if (sessionPromiseRef.current) {
      sessionPromiseRef.current.then((session) => {
        try {
          session.close();
        } catch (e) {
          console.error('Error closing session', e);
        }
      }).catch(() => {});
      sessionPromiseRef.current = null;
    }
    if (audioStreamerRef.current) {
      audioStreamerRef.current.stop();
      audioStreamerRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    if (videoIntervalRef.current) {
      window.clearInterval(videoIntervalRef.current);
      videoIntervalRef.current = null;
    }
    setIsConnected(false);
    setIsConnecting(false);
  }, []);

  const connect = useCallback(async (mode: 'assistant' | 'translator' = 'assistant', targetLanguage: string = 'Spanish', voiceName: string = 'Zephyr') => {
    if (isConnected || isConnecting) return;
    setIsConnecting(true);
    setError(null);
    setTranscript('');

    try {
      // 1. Request Microphone
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      // 2. Setup Audio Capture (16kHz)
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      audioContextRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      sourceRef.current = source;
      
      // Use ScriptProcessorNode for simplicity in capturing raw PCM
      const processor = audioCtx.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;
      
      source.connect(processor);
      processor.connect(audioCtx.destination);

      // 3. Setup Audio Playback
      audioStreamerRef.current = new AudioStreamer();

      const systemInstruction = mode === 'translator' 
        ? `You are a real-time audio translator. The user will speak to you. You must immediately translate whatever they say into ${targetLanguage} and speak the translation aloud. Do not answer questions, do not add conversational filler, ONLY translate.`
        : "You are a helpful, concise AI assistant for a user using an accessibility app. You can see what the user sees through their camera. Keep your answers brief and conversational.";

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

      // 4. Connect to Gemini Live API
      const sessionPromise = ai.live.connect({
        model: "gemini-2.5-flash-native-audio-preview-09-2025",
        callbacks: {
          onopen: () => {
            console.log('Live API onopen fired');
            setIsConnected(true);
            setIsConnecting(false);
          },
          onmessage: async (message: LiveServerMessage) => {
            // Handle Audio Output
            const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (base64Audio && audioStreamerRef.current) {
              audioStreamerRef.current.addPCM16(base64Audio);
            }

            // Handle Interruption
            if (message.serverContent?.interrupted) {
              if (audioStreamerRef.current) {
                audioStreamerRef.current.interrupt();
              }
            }

            // Handle Transcription
            const modelText = message.serverContent?.modelTurn?.parts?.[0]?.text;
            if (modelText) {
              setTranscript(prev => prev + modelText);
            }
          },
          onclose: () => {
            console.log('Live API onclose fired');
            disconnect();
          },
          onerror: (err) => {
            console.error('Live API Error:', err);
            setError('Connection error occurred.');
            disconnect();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceName } },
          },
          systemInstruction: systemInstruction,
          inputAudioTranscription: {},
          outputAudioTranscription: {},
        },
      });

      sessionPromiseRef.current = sessionPromise;

      connectionTimeoutRef.current = window.setTimeout(() => {
        if (sessionPromiseRef.current === sessionPromise && isConnecting) {
          console.error('Connection timed out');
          setError('Connection timed out. Please try again.');
          disconnect();
        }
      }, 15000);

      sessionPromise.then((session) => {
        if (connectionTimeoutRef.current) {
          clearTimeout(connectionTimeoutRef.current);
          connectionTimeoutRef.current = null;
        }
        if (sessionPromiseRef.current !== sessionPromise) {
          // Disconnected while connecting
          session.close();
          return;
        }
        console.log('Live API session connected');
        setIsConnected(true);
        setIsConnecting(false);

        // Start sending audio chunks
        processor.onaudioprocess = (e) => {
          const inputData = e.inputBuffer.getChannelData(0);
          const base64Data = float32ArrayToBase64(inputData);
          
          session.sendRealtimeInput({
            media: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
          });
        };

        // Start sending video frames (1 fps)
        videoIntervalRef.current = window.setInterval(() => {
          if (videoRef.current && videoRef.current.readyState >= 2) {
            const canvas = document.createElement('canvas');
            canvas.width = videoRef.current.videoWidth;
            canvas.height = videoRef.current.videoHeight;
            const ctx = canvas.getContext('2d');
            if (ctx) {
              ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
              const dataUrl = canvas.toDataURL('image/jpeg', 0.5);
              const base64Data = dataUrl.split(',')[1];
              
              session.sendRealtimeInput({
                media: { data: base64Data, mimeType: 'image/jpeg' }
              });
            }
          }
        }, 1000);
      }).catch((err) => {
        console.error('Failed to connect session:', err);
        setError(err.message || 'Failed to connect to the server.');
        disconnect();
      });

    } catch (err: any) {
      console.error('Failed to connect:', err);
      setError(err.message || 'Failed to access microphone.');
      disconnect();
    }
  }, [isConnected, isConnecting, disconnect, videoRef]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      disconnect();
    };
  }, [disconnect]);

  return {
    isConnected,
    isConnecting,
    error,
    connect,
    disconnect,
    transcript
  };
}
