import { motion } from 'motion/react';
import { useState } from 'react';
import { useAppSounds } from '../hooks/useSound';
import { Play, Pause, SkipForward, SkipBack, Music2 } from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const { playClick, playHover } = useAppSounds();

  return (
    <motion.div 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed bottom-8 left-8 z-40 hidden lg:block"
    >
      <div className="glass-card p-4 w-64 border-white/5 hover:border-white/20 transition-all group overflow-hidden">
        {/* Waveform visualization mock */}
        <div className="flex items-end gap-1 h-8 mb-4">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                height: isPlaying ? [10, 24, 8, 20, 10] : [4, 4, 4],
                backgroundColor: isPlaying ? ['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.8)', 'rgba(255,255,255,0.2)'] : 'rgba(255,255,255,0.1)'
              }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.05 }}
              className="flex-1 rounded-full"
            />
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-zinc-900 flex items-center justify-center text-white border border-white/5 relative overflow-hidden">
             <Music2 size={20} className={isPlaying ? 'animate-spin-slow' : ''} />
             {isPlaying && <div className="absolute inset-0 bg-accent-purple/20 blur-[10px]" />}
          </div>
          <div className="flex-1 min-w-0">
             <h5 className="text-[11px] font-bold text-white truncate uppercase tracking-tight">VIBE_SYSTEM_ACTIVE</h5>
             <p className="text-[9px] text-zinc-500 font-mono tracking-widest">PHONK / EXPERIMENTAL</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={playClick} className="text-zinc-600 hover:text-white transition-colors"><SkipBack size={14}/></button>
            <button 
              onClick={() => {
                setIsPlaying(!isPlaying);
                playClick();
              }}
              className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
            >
              {isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" className="ml-0.5" />}
            </button>
            <button onClick={playClick} className="text-zinc-600 hover:text-white transition-colors"><SkipForward size={14}/></button>
          </div>
          <div className="text-[9px] font-mono text-zinc-700">02:43 / 03:20</div>
        </div>
      </div>
    </motion.div>
  );
}
