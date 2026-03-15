import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Sparkles, Camera, Mic, Languages, Shield, Lightbulb } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Docs() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-slate-950/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
              <Sparkles size={18} className="text-white" />
            </div>
            <span className="font-semibold text-lg tracking-tight">Alex</span>
          </div>
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-32 pb-24 max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            Agent Manual
          </h1>
          <p className="text-xl text-slate-400 mb-12 leading-relaxed">
            Welcome to the official documentation for Alex. Learn how to operate the agent, understand its capabilities, and get the most out of your real-time AI assistant.
          </p>

          <div className="space-y-12">
            
            {/* Section 1: What is Alex? */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                  <Sparkles size={20} className="text-indigo-400" />
                </div>
                <h2 className="text-2xl font-semibold">What is Alex?</h2>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Alex is a real-time, multimodal AI agent designed to help you interact with the world around you. By combining advanced computer vision with natural language processing, Alex can see through your camera, listen through your microphone, and speak back to you instantly.
              </p>
            </section>

            {/* Section 2: Getting Started */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                  <Camera size={20} className="text-emerald-400" />
                </div>
                <h2 className="text-2xl font-semibold">Getting Started</h2>
              </div>
              <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-medium text-white">Permissions</h3>
                <p className="text-slate-300 leading-relaxed">
                  To function properly, Alex requires access to your device's camera and microphone. When you first launch the app, your browser will prompt you for these permissions. 
                </p>
                <ul className="list-disc list-inside text-slate-400 space-y-2 mt-2">
                  <li><strong>Camera:</strong> Allows Alex to see your environment and answer questions about what is in front of you.</li>
                  <li><strong>Microphone:</strong> Allows you to speak to Alex naturally, hands-free.</li>
                </ul>
                <p className="text-sm text-slate-500 mt-4">
                  <em>Note: If you deny camera access, you can still use Alex in audio-only mode.</em>
                </p>
              </div>
            </section>

            {/* Section 3: Operating Modes */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center border border-amber-500/30">
                  <Languages size={20} className="text-amber-400" />
                </div>
                <h2 className="text-2xl font-semibold">Operating Modes</h2>
              </div>
              <p className="text-slate-300 leading-relaxed mb-4">
                Before connecting, you can choose how you want Alex to behave using the mode selector on the main screen.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6">
                  <h3 className="text-lg font-medium text-white mb-2">Assistant Mode</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    The default mode. Alex acts as a general-purpose helper. You can ask it to describe a room, read a sign, identify an object, or just have a normal conversation.
                  </p>
                </div>
                <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6">
                  <h3 className="text-lg font-medium text-white mb-2">Translator Mode</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Select a target language from the dropdown. Alex will listen to what you say (or look at text in the camera) and translate it into your chosen language in real-time.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4: Best Practices */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                  <Lightbulb size={20} className="text-blue-400" />
                </div>
                <h2 className="text-2xl font-semibold">Tips for Effective Use</h2>
              </div>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0 border border-white/10 text-sm font-medium">1</div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Ensure Good Lighting</h4>
                    <p className="text-slate-400 text-sm">For visual tasks, make sure the area is well-lit. If Alex cannot clearly see an object, it may ask you to move closer or turn on a light.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0 border border-white/10 text-sm font-medium">2</div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Speak Clearly</h4>
                    <p className="text-slate-400 text-sm">While Alex is good at understanding natural speech, speaking clearly and minimizing background noise will yield the best results.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0 border border-white/10 text-sm font-medium">3</div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Be Specific</h4>
                    <p className="text-slate-400 text-sm">Instead of asking "What's this?", try asking "What does the text on this red box say?" Specific prompts guide the AI's attention.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 5: Privacy & Settings */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-rose-500/20 flex items-center justify-center border border-rose-500/30">
                  <Shield size={20} className="text-rose-400" />
                </div>
                <h2 className="text-2xl font-semibold">Privacy & Settings</h2>
              </div>
              <p className="text-slate-300 leading-relaxed mb-4">
                We value your privacy. Your camera feed and audio are processed in real-time and are not permanently stored on our servers.
              </p>
              <ul className="list-disc list-inside text-slate-400 space-y-2">
                <li><strong>History:</strong> Your conversation transcripts are saved locally on your device for 7 days. You can view or clear them at any time using the History button (clock icon) in the app.</li>
                <li><strong>Settings:</strong> Use the Settings menu (gear icon) to toggle Dark Mode or hide the live transcript if you find it distracting.</li>
              </ul>
            </section>

          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Alex. All rights reserved.</p>
      </footer>
    </div>
  );
}
