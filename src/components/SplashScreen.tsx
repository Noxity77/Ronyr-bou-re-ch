import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 1000);
          return 100;
        }
        return prev + 1;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center font-mono selection:bg-accent-purple/30">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl tracking-[0.3em] font-light text-white mb-2">NOXITY</h1>
        <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Digital Entity // Identity Link</p>
      </motion.div>

      <div className="w-64 h-[1px] bg-zinc-900 overflow-hidden relative">
        <motion.div 
          className="h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 flex items-center gap-4 text-[10px] text-zinc-600">
        <span>LINK_SECURE: OK</span>
        <span className="w-8 text-right">{progress}%</span>
        <span>SYSTEM_LOAD: STABLE</span>
      </div>

      {/* Decorative corners */}
      <div className="absolute top-12 left-12 w-8 h-8 border-t border-l border-zinc-800" />
      <div className="absolute top-12 right-12 w-8 h-8 border-t border-r border-zinc-800" />
      <div className="absolute bottom-12 left-12 w-8 h-8 border-b border-l border-zinc-800" />
      <div className="absolute bottom-12 right-12 w-8 h-8 border-b border-r border-zinc-800" />
    </div>
  );
}
