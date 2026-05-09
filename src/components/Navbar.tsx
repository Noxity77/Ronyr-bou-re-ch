import { motion } from 'motion/react';
import { useAppSounds } from '../hooks/useSound';
import { cn } from '../lib/utils';
import { Menu, X, Github, Instagram, Twitter } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { playHover, playClick } = useAppSounds();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Identity', href: '#hero' },
    { name: 'Synapse', href: '#about' },
    { name: 'Core', href: '#skills' },
    { name: 'Projected', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex items-center justify-between pointer-events-none">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="pointer-events-auto cursor-pointer"
        onMouseEnter={playHover}
        onClick={playClick}
      >
        <span className="text-xl font-display font-bold tracking-tighter text-white">N.</span>
      </motion.div>

      {/* Desktop Menu */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="hidden md:flex items-center gap-8 glass px-6 py-3 rounded-full pointer-events-auto border-white/5"
      >
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onMouseEnter={playHover}
            onClick={playClick}
            className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors"
          >
            {item.name}
          </a>
        ))}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-4 pointer-events-auto"
      >
        <div className="flex items-center gap-3 mr-4">
          < सोशलIcon Icon={Instagram} href="https://www.instagram.com/7xeedead_/" />
          < सोशलIcon Icon={Twitter} href="#" />
        </div>
        
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-white"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.div>

      {/* Mobile Menu Overlay */}
      {/* ... simplified for layout demo ... */}
    </nav>
  );
}

function सोशलIcon({ Icon, href }: { Icon: any; href: string }) {
  const { playHover, playClick } = useAppSounds();
  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-zinc-500 hover:text-white transition-colors"
      onMouseEnter={playHover}
      onClick={playClick}
    >
      <Icon size={16} />
    </a>
  );
}
