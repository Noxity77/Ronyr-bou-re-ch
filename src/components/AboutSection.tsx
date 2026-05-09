import { motion } from 'motion/react';
import { useAppSounds } from '../hooks/useSound';
import { User } from 'lucide-react';

export default function AboutSection() {
  const { playHover } = useAppSounds();

  return (
    <section id="about" className="py-32 px-4 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Holographic Profile Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
            onMouseEnter={playHover}
          >
            <div className="absolute -inset-4 bg-accent-purple/10 blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="glass-card p-8 md:p-12 relative overflow-hidden border-white/10">
              {/* Scanline animation */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <motion.div 
                  className="w-full h-[2px] bg-white/10 blur-[1px]"
                  animate={{ top: ['0%', '100%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                />
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-center mb-12">
                <div className="w-32 h-32 rounded-3xl bg-zinc-900 border border-white/10 flex items-center justify-center overflow-hidden relative group-hover:border-accent-purple/50 transition-colors">
                  <User size={48} className="text-zinc-600" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                </div>
                <div>
                  <h3 className="text-3xl font-display font-bold text-white mb-2 tracking-tight">OMAR (NOXITY)</h3>
                  <div className="flex gap-4">
                    <span className="text-[10px] text-accent-purple font-mono uppercase tracking-[0.2em] px-3 py-1 bg-accent-purple/10 rounded-full border border-accent-purple/20">Citizen.V2</span>
                    <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.2em] px-3 py-1 bg-zinc-900 rounded-full border border-white/5">Verified</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-4 border border-zinc-900 rounded-xl bg-black/40">
                <p className="text-xs font-mono text-zinc-500 leading-relaxed italic">
                  "I love honest people and hate lies. Loyalty is something I value deeply."
                </p>
              </div>
            </div>
          </motion.div>

          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-5xl font-display font-bold text-white tracking-tighter">BEYOND THE <span className="text-accent-purple">INTERFACE</span></h2>
              <div className="w-20 h-1 bg-accent-purple" />
            </div>

            <div className="space-y-6 text-zinc-400 font-light leading-relaxed text-lg">
              <p>
                Yo, I’m Omar. Just a normal guy who loves gaming, eating random foods, sleeping too much, and hanging out with friends whenever possible. I recently passed school and now I’m heading into college life, still trying to understand how studying is supposed to be fun.
              </p>
              <p>
                Most of my day goes into playing Valorant, talking with people on Discord, watching random videos, and chilling. I can literally spend hours in voice chat with friends laughing at the dumbest things.
              </p>
              <p>
                 I’m honestly not the type who enjoys studying all day. I’d rather enjoy life, play games, explore new stuff online, and make good memories with people around me. Lazy? Yeah, probably. But at least I’m enjoying life my own way.
              </p>
              <p className="text-white font-medium border-l-2 border-accent-purple pl-6 py-2 bg-accent-purple/5">
                Food, games, sleep, friends, repeat. That’s basically my lifestyle.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
