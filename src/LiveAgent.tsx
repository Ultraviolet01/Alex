import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, X, Settings, Loader2, Camera, History, Languages, MessageSquare, Mic2, Trash2 } from 'lucide-react';
import { useCamera } from './hooks/useCamera';
import { useLiveAPI } from './hooks/useLiveAPI';
import { useHistory } from './hooks/useHistory';
import { motion, AnimatePresence } from 'motion/react';

const SUPPORTED_LANGUAGES = [
  'Spanish', 'French', 'German', 'Chinese', 'Japanese', 
  'Korean', 'Arabic', 'Hindi', 'Portuguese', 'Russian', 
  'Italian', 'Dutch', 'Turkish', 'Vietnamese'
];

const SUPPORTED_VOICES = [
  'Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr'
];

export default function LiveAgent() {
  const { videoRef, hasPermission, captureFrame } = useCamera();
  const { isConnected, isConnecting, error, connect, disconnect, transcript } = useLiveAPI(videoRef);
  const { history, addSession, clearHistory } = useHistory();

  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [mode, setMode] = useState<'assistant' | 'translator'>('assistant');
  const [targetLanguage, setTargetLanguage] = useState('Spanish');
  const [voice, setVoice] = useState('Zephyr');
  const [showTranscript, setShowTranscript] = useState(true);

  // Save session to history when disconnected
  const prevIsConnected = useRef(isConnected);
  useEffect(() => {
    if (prevIsConnected.current && !isConnected && transcript.trim()) {
      addSession({
        mode: mode === 'translator' ? `Translator (${targetLanguage})` : 'Assistant',
        transcript: transcript.trim()
      });
    }
    prevIsConnected.current = isConnected;
  }, [isConnected, transcript, mode, targetLanguage, addSession]);

  const handleConnect = () => {
    if (isConnected) {
      disconnect();
    } else {
      connect(mode, targetLanguage, voice);
    }
  };

  const themeClasses = isDarkMode
    ? "bg-slate-900 text-white border-slate-700"
    : "bg-slate-50 text-slate-900 border-slate-200";

  const buttonClasses = isDarkMode
    ? "bg-slate-800 border-2 border-slate-600 text-white hover:bg-slate-700 active:bg-slate-600"
    : "bg-white border-2 border-slate-200 text-slate-900 hover:bg-slate-100 active:bg-slate-200";

  const textClasses = isDarkMode ? "text-white" : "text-slate-900";
  const textMutedClasses = isDarkMode ? "text-slate-400" : "text-slate-500";
  const cardClasses = isDarkMode 
    ? "bg-slate-800/50 border-slate-700" 
    : "bg-white border-slate-200 shadow-sm";

  return (
    <div className={`fixed inset-0 flex flex-col ${isDarkMode ? 'bg-black' : 'bg-slate-100'} overflow-hidden font-sans`}>
      {/* Header */}
      <header className={`flex justify-between items-center p-4 z-10 ${isDarkMode ? 'bg-slate-900/80 backdrop-blur-md' : 'bg-white/80 backdrop-blur-md border-b border-slate-200'}`}>
        <h1 className={`text-2xl font-bold ${textClasses}`}>
          Alex
        </h1>
        <div className="flex gap-2">
          <button
            onClick={() => setIsHistoryOpen(true)}
            className={`p-2 rounded-full ${buttonClasses}`}
            aria-label="History"
          >
            <History size={20} />
          </button>
          <button
            onClick={() => setIsSettingsOpen(true)}
            className={`p-2 rounded-full ${buttonClasses}`}
            aria-label="Settings"
          >
            <Settings size={20} />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col">
        {/* Camera View */}
        <div className="absolute inset-0 z-0 bg-black">
          {hasPermission === false ? (
            <div className="flex flex-col items-center justify-center h-full text-white text-center p-8 bg-slate-900">
              <Camera size={48} className="mb-4 text-indigo-400" />
              <p className="text-xl font-medium mb-2">Camera Off</p>
              <p className="text-slate-400">You can still use the microphone to talk.</p>
            </div>
          ) : (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Controls Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 z-10 bg-gradient-to-t from-black/90 via-black/60 to-transparent pb-8 pt-20">
          <div className="flex flex-col items-center justify-center gap-4">
            
            {/* Mode Selector */}
            {!isConnected && !isConnecting && (
              <div className="flex flex-col items-center gap-3 mb-4">
                <div className={`flex p-1 rounded-2xl ${isDarkMode ? 'bg-slate-800/80' : 'bg-slate-900/80'} backdrop-blur-sm border border-white/10`}>
                  <button
                    onClick={() => setMode('assistant')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                      mode === 'assistant' 
                        ? 'bg-indigo-600 text-white shadow-lg' 
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    <MessageSquare size={16} />
                    Assistant
                  </button>
                  <button
                    onClick={() => setMode('translator')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                      mode === 'translator' 
                        ? 'bg-indigo-600 text-white shadow-lg' 
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    <Languages size={16} />
                    Translator
                  </button>
                </div>
                
                {mode === 'translator' && (
                  <select
                    value={targetLanguage}
                    onChange={(e) => setTargetLanguage(e.target.value)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium appearance-none text-center ${
                      isDarkMode
                        ? 'bg-slate-800/80 text-white border border-white/10'
                        : 'bg-slate-900/80 text-white border border-white/10'
                    }`}
                  >
                    {SUPPORTED_LANGUAGES.map(lang => (
                      <option key={lang} value={lang}>Translate to {lang}</option>
                    ))}
                  </select>
                )}
                
                <div className="flex items-center gap-2">
                  <Mic2 size={16} className="text-white/70" />
                  <select
                    value={voice}
                    onChange={(e) => setVoice(e.target.value)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium appearance-none text-center ${
                      isDarkMode
                        ? 'bg-slate-800/80 text-white border border-white/10'
                        : 'bg-slate-900/80 text-white border border-white/10'
                    }`}
                  >
                    {SUPPORTED_VOICES.map(v => (
                      <option key={v} value={v}>Voice: {v}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-2 rounded-lg text-sm mb-2 max-w-xs text-center">
                {error}
              </div>
            )}

            <button
              onClick={handleConnect}
              disabled={isConnecting}
              className={`flex items-center justify-center w-24 h-24 rounded-full transition-all transform active:scale-95 shadow-2xl ${
                isConnected 
                  ? 'bg-red-500 text-white hover:bg-red-600 border-4 border-red-400/50 animate-pulse' 
                  : isConnecting
                    ? 'bg-slate-600 text-white cursor-not-allowed'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 border-4 border-indigo-500/50'
              }`}
              aria-label={isConnected ? "Disconnect" : "Connect"}
            >
              {isConnecting ? (
                <Loader2 size={40} className="animate-spin" />
              ) : isConnected ? (
                <MicOff size={40} />
              ) : (
                <Mic size={40} />
              )}
            </button>
            <p className={`text-center text-lg font-medium ${isDarkMode ? 'text-white' : 'text-white'}`}>
              {isConnecting 
                ? "Connecting..." 
                : isConnected 
                  ? (mode === 'translator' ? `Translating to ${targetLanguage}...` : "Listening... Talk freely") 
                  : "Tap to start"}
            </p>
            {showTranscript && transcript && (
              <p className="text-center text-sm text-white/70 max-w-md mt-2">
                "{transcript}"
              </p>
            )}
          </div>
        </div>

        {/* History Overlay */}
        <AnimatePresence>
          {isHistoryOpen && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`absolute inset-0 z-40 flex flex-col ${themeClasses}`}
            >
              <div className={`flex justify-between items-center p-4 border-b-4 ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                <h2 className="text-2xl font-bold">History</h2>
                <div className="flex gap-2">
                  {history.length > 0 && (
                    <button
                      onClick={clearHistory}
                      className={`p-3 rounded-full ${buttonClasses} text-red-400 hover:text-red-300`}
                      aria-label="Clear History"
                    >
                      <Trash2 size={24} />
                    </button>
                  )}
                  <button
                    onClick={() => setIsHistoryOpen(false)}
                    className={`p-3 rounded-full ${buttonClasses}`}
                    aria-label="Close History"
                  >
                    <X size={32} />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {history.length === 0 ? (
                  <p className={`text-center mt-10 text-lg ${textMutedClasses}`}>
                    No history found for the last 7 days.
                  </p>
                ) : (
                  history.map((session) => (
                    <div 
                      key={session.id} 
                      className={`p-4 rounded-2xl border ${cardClasses}`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-indigo-500">{session.mode}</span>
                        <span className={`text-xs ${textMutedClasses}`}>
                          {new Date(session.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className={`text-sm whitespace-pre-wrap ${textClasses}`}>
                        {session.transcript}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Settings Overlay */}
        <AnimatePresence>
          {isSettingsOpen && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`absolute inset-0 z-40 flex flex-col ${themeClasses}`}
            >
              <div className={`flex justify-between items-center p-4 border-b-4 ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                <h2 className="text-2xl font-bold">Settings</h2>
                <button
                  onClick={() => setIsSettingsOpen(false)}
                  className={`p-3 rounded-full ${buttonClasses}`}
                  aria-label="Close Settings"
                >
                  <X size={32} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-md mx-auto space-y-6">
                  
                  {/* Appearance & UI */}
                  <div className={`p-4 rounded-2xl border ${cardClasses}`}>
                    <h3 className="text-lg font-semibold mb-4 text-indigo-500">Appearance & UI</h3>
                    
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <p className={`font-medium ${textClasses}`}>Dark Mode</p>
                        <p className={`text-sm ${textMutedClasses}`}>Toggle dark and light theme</p>
                      </div>
                      <button 
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isDarkMode ? 'bg-indigo-600' : 'bg-slate-300'}`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isDarkMode ? 'translate-x-6' : 'translate-x-1'}`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`font-medium ${textClasses}`}>Live Transcript</p>
                        <p className={`text-sm ${textMutedClasses}`}>Show text of what is being said</p>
                      </div>
                      <button 
                        onClick={() => setShowTranscript(!showTranscript)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${showTranscript ? 'bg-indigo-600' : 'bg-slate-300'}`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${showTranscript ? 'translate-x-6' : 'translate-x-1'}`} />
                      </button>
                    </div>
                  </div>

                  {/* Voice Info */}
                  <div className={`p-4 rounded-2xl border ${cardClasses}`}>
                    <h3 className="text-lg font-semibold mb-2 text-indigo-500">Voice</h3>
                    <p className={`text-sm ${textMutedClasses}`}>
                      Voice selection is handled automatically by the Gemini Live API. You can change the preferred voice on the main screen.
                    </p>
                  </div>

                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
