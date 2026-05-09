import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { useAppSounds } from '../hooks/useSound';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { useLanyard } from '../hooks/useLanyard';
import { cn } from '../lib/utils';

export default function HeroSection() {
  const { playHover, playClick } = useAppSounds();
  const presence = useLanyard('1089500147479756841');
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ['Web Developer', 'Gamer'];

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex(prev => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 px-4 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent-purple/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-white/5 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="container mx-auto z-10 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[10px] uppercase tracking-[0.6em] text-zinc-500 mb-6 font-mono"
        >
          Yoo Homiess welcome
        </motion.p>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, ease: 'easeOut' }}
           className="mb-8"
        >
          <h1 className="text-8xl md:text-[12rem] font-display font-black tracking-tighter leading-none text-white text-glow-white">
            NOXITY
          </h1>
        </motion.div>

        <div className="h-12 overflow-hidden flex justify-center items-center">
          <motion.p 
            key={roleIndex}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="text-xl md:text-2xl font-mono text-zinc-400 font-light tracking-[0.2em] uppercase"
          >
            {roles[roleIndex]}
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-6"
        >
          <CTAButton 
            variant="primary" 
            text="Hire Me" 
            href="mailto:oyesport0@gmail.com" 
            icon={<Mail size={16} />} 
          />
          <CTAButton 
            variant="secondary" 
            text="Contact" 
            href="tel:01322202227" 
            icon={<Phone size={16} />} 
          />
        </motion.div>
      </div>

      {/* Online Status (Lanyard) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute bottom-12 left-12 flex items-center gap-3 glass-card px-4 py-2 border-white/5"
      >
        <div className={`w-2 h-2 rounded-full shadow-[0_0_8px_currentColor] ${
          presence?.discord_status === 'online' ? 'text-green-500 bg-green-500' : 
          presence?.discord_status === 'dnd' ? 'text-red-500 bg-red-500' :
          presence?.discord_status === 'idle' ? 'text-orange-500 bg-orange-500' : 'text-zinc-600 bg-zinc-600'
        }`} />
        <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-400">
          {presence?.discord_status || 'offline'}
        </span>
      </motion.div>
    </section>
  );
}

function CTAButton({ variant, text, href, icon }: { variant: 'primary' | 'secondary', text: string, href: string, icon?: any }) {
  const { playHover, playClick } = useAppSounds();
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.a
      href={href}
      onMouseEnter={() => {
        setIsHovered(true);
        playHover();
      }}
      onMouseLeave={() => setIsHovered(false)}
      onClick={playClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "group relative flex items-center gap-3 px-8 py-4 rounded-full text-[11px] uppercase tracking-[0.2em] transition-all duration-300 overflow-hidden",
        variant === 'primary' 
          ? "bg-white text-black font-bold shadow-[0_0_20px_rgba(255,255,255,0.2)]" 
          : "glass border-white/10 text-white hover:bg-white/5"
      )}
    >
      <span className="relative z-10 flex items-center gap-2">
        {text}
        {icon && <span className="text-zinc-500 group-hover:text-inherit transition-colors">{icon}</span>}
      </span>
      
      {/* Bubble Effect */}
      <AnimatePresence>
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0, x: Math.random() * 100 - 50, y: 20 }}
                animate={{ 
                  opacity: [0, 0.4, 0], 
                  scale: [0.5, 1.5, 0.8], 
                  y: -60,
                  x: (Math.random() * 40 - 20)
                }}
                exit={{ opacity: 0 }}
                transition={{ 
                  duration: 1 + Math.random(), 
                  repeat: Infinity,
                  delay: i * 0.1
                }}
                className={cn(
                  "absolute bottom-0 left-1/2 w-4 h-4 rounded-full blur-[2px]",
                  variant === 'primary' ? "bg-black/10" : "bg-white/20"
                )}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </div>
    </motion.a>
  );
}
