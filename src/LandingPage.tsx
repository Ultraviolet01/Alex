import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Eye, Mic, Languages, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-slate-950/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
              <Sparkles size={18} className="text-white" />
            </div>
            <span className="font-semibold text-lg tracking-tight">Alex</span>
          </div>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => navigate('/docs')}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Docs
            </button>
            <button 
              onClick={() => navigate('/app')}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Launch App
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(99,102,241,0.15),transparent_50%)]" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Live Agent v2.0
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent"
            >
              See the world. <br /> Hear the world.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg lg:text-xl text-slate-400 mb-10 leading-relaxed"
            >
              Alex is your intelligent live agent that uses advanced computer vision and speech recognition to describe your surroundings, read text, and translate languages in real-time.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <button 
                onClick={() => navigate('/app')}
                className="inline-flex items-center gap-2 bg-white text-slate-950 px-8 py-4 rounded-full font-medium text-lg hover:bg-slate-100 transition-transform hover:scale-105 active:scale-95"
              >
                Start Live Agent
                <ArrowRight size={20} />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Screenshot/Mockup Area */}
      <section className="py-10 relative z-10">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl border border-white/10 bg-slate-900/50 p-2 backdrop-blur-sm shadow-2xl shadow-indigo-500/10"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10 rounded-2xl" />
            <div className="aspect-video rounded-xl bg-slate-800 overflow-hidden relative flex items-center justify-center border border-white/5">
              {/* Abstract representation of the app interface */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity" />
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20" />
              
              <div className="relative z-20 flex flex-col items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center">
                  <Mic size={32} className="text-white" />
                </div>
                <div className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                  <p className="text-white/90 font-medium tracking-wide">"What's in front of me?"</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Powerful Capabilities</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Everything you need to interact with your environment seamlessly.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Eye size={24} className="text-indigo-400" />,
                title: "Visual Analysis",
                description: "Point your camera at anything. The AI will instantly describe objects, scenes, and text in your environment."
              },
              {
                icon: <Mic size={24} className="text-emerald-400" />,
                title: "Voice Commands",
                description: "Completely hands-free operation. Just ask questions naturally and receive spoken responses."
              },
              {
                icon: <Languages size={24} className="text-amber-400" />,
                title: "Real-time Translation",
                description: "Translate text from images or spoken words into over 15 different languages instantly."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-slate-900/50 border border-white/5 hover:bg-slate-800/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-6 border border-white/5">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative z-10 border-t border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_center,rgba(99,102,241,0.1),transparent_50%)]" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to experience the world differently?</h2>
          <p className="text-xl text-slate-400 mb-10">Launch the live agent now directly in your browser. No installation required.</p>
          <button 
            onClick={() => navigate('/app')}
            className="inline-flex items-center gap-2 bg-indigo-500 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-indigo-600 transition-transform hover:scale-105 active:scale-95 shadow-[0_0_40px_-10px_rgba(99,102,241,0.5)]"
          >
            Open Live Agent
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-8 border-t border-white/5 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Alex. All rights reserved.</p>
      </footer>
    </div>
  );
}
