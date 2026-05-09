import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { useAppSounds } from '../hooks/useSound';
import { Brain, Trophy, RefreshCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

const ICONS = ['🎮', '💻', '🔮', '⚛️', '🌌', '⚡', '🤖', '👾'];

export default function FunZone() {
  const [cards, setCards] = useState<{ id: number; emoji: string; flipped: boolean; matched: boolean }[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const { playHover, playClick, playSuccess } = useAppSounds();

  const initGame = () => {
    const shuffled = [...ICONS, ...ICONS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }));
    setCards(shuffled);
    setFlipped([]);
    setScore(0);
  };

  useEffect(() => {
    initGame();
  }, []);

  useEffect(() => {
    if (flipped.length === 2) {
      const [first, second] = flipped;
      if (cards[first].emoji === cards[second].emoji) {
        setCards(prev => prev.map((c, i) => i === first || i === second ? { ...c, matched: true } : c));
        setScore(s => s + 10);
        playSuccess();
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  }, [flipped]);

  useEffect(() => {
    if (cards.length > 0 && cards.every(c => c.matched)) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#a855f7', '#ffffff', '#000000']
      });
    }
  }, [cards]);

  return (
    <section id="fun" className="py-32 px-4 relative overflow-hidden bg-black/50">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl font-display font-black tracking-tighter text-white uppercase">NEURAL_STIM</h2>
          <p className="text-[10px] text-zinc-500 font-mono tracking-[0.4em] uppercase">Cognitive Efficiency Test</p>
        </div>

        <div className="glass-card p-12 border-white/5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-4">
               <div className="p-3 bg-zinc-900 rounded-xl border border-white/5 text-accent-purple">
                 <Trophy size={20} />
               </div>
               <div>
                 <span className="text-[10px] text-zinc-500 font-mono block uppercase">SCORE_VAL</span>
                 <span className="text-xl font-mono text-white">{score}</span>
               </div>
            </div>
            <button 
              onClick={() => { initGame(); playClick(); }}
              className="px-6 py-2 glass rounded-full text-[10px] uppercase font-mono tracking-widest text-white hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <RefreshCcw size={12} />
              Reset_Link
            </button>
          </div>

          <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
            {cards.map((card, i) => (
              <motion.div
                key={card.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (flipped.length < 2 && !flipped.includes(i) && !card.matched) {
                    setFlipped([...flipped, i]);
                    playClick();
                  }
                }}
                className={cn(
                  "aspect-square rounded-xl cursor-pointer flex items-center justify-center text-3xl transition-all duration-500 transform-gpu preserve-3d relative",
                  flipped.includes(i) || card.matched ? "bg-white text-black" : "bg-zinc-900 border border-white/5"
                )}
              >
                {(flipped.includes(i) || card.matched) ? card.emoji : <Brain size={24} className="text-zinc-800" />}
                
                {card.matched && (
                  <motion.div 
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    className="absolute inset-0 bg-accent-purple/20 rounded-xl"
                  />
                )}
              </motion.div>
            ))}
          </div>

          {cards.length > 0 && cards.every(c => c.matched) && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center backdrop-blur-xl"
            >
              <h3 className="text-4xl font-display font-black text-white mb-4">SYNAPSE_LINKED</h3>
              <p className="text-zinc-500 mb-8 font-mono">Cognitive performance optimal.</p>
              <button 
                onClick={initGame}
                className="px-12 py-4 bg-white text-black rounded-full font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all"
              >
                Re-initialize
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}
