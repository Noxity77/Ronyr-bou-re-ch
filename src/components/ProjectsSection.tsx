import { motion } from 'motion/react';
import { useAppSounds } from '../hooks/useSound';
import { ExternalLink, Github, Code2, Globe } from 'lucide-react';

export default function ProjectsSection() {
  const { playHover, playClick } = useAppSounds();

  const projects = [
    {
      title: 'CYBER_HUB',
      desc: 'A futuristic personal ecosystem with real-time biometric mock-ups and AI integration.',
      tags: ['React', 'Framer Motion', 'Tailwind'],
      link: '#',
      icon: Globe
    },
    {
      title: 'VALO_STATS v2',
      desc: 'Advanced statistical tracking dashboard for competitive gaming performance.',
      tags: ['TypeScript', 'Next.js', 'API'],
      link: '#',
      icon: Code2
    },
    {
      title: 'NEURAL_LINK',
      desc: 'Experimental interface designed for high-density information display and control.',
      tags: ['SASS', 'Animation', 'GSAP'],
      link: '#',
      icon: Globe
    }
  ];

  return (
    <section id="projects" className="py-32 px-4 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <h2 className="text-6xl font-display font-black tracking-tighter text-white">PROJECTED</h2>
            <div className="w-24 h-1 bg-white" />
            <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Digital Architectures // Neural Nets</p>
          </div>
          <div className="text-right hidden md:block">
            <span className="text-sm font-mono text-zinc-700 uppercase tracking-widest">[TOTAL_ARCHIVES: 3]</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onMouseEnter={playHover}
              className="glass-card group overflow-hidden border-white/5 hover:border-white/10 transition-all flex flex-col"
            >
              <div className="relative h-48 bg-zinc-950 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/10 to-transparent group-hover:opacity-100 opacity-50 transition-opacity" />
                <p.icon size={48} className="text-zinc-800 group-hover:text-white/20 transition-all duration-700 group-hover:scale-125" />
                
                {/* Overlay hover content */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="text-center">
                    <span className="text-[10px] font-mono text-white/50 block mb-4 uppercase tracking-[0.4em]">View Archive</span>
                    <button 
                      onClick={playClick}
                      className="p-4 rounded-full bg-white text-black hover:scale-110 active:scale-95 transition-all"
                    >
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <h4 className="text-xl font-bold text-white mb-2 tracking-tight uppercase">{p.title}</h4>
                <p className="text-sm text-zinc-500 leading-relaxed mb-8 flex-1">{p.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {p.tags.map(t => (
                    <span key={t} className="text-[9px] font-mono text-zinc-400 bg-white/5 px-3 py-1 rounded-full border border-white/5">{t}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                   <div className="flex items-center gap-4">
                     <Github size={16} className="text-zinc-600 hover:text-white cursor-pointer transition-colors" />
                     <ExternalLink size={16} className="text-zinc-600 hover:text-white cursor-pointer transition-colors" />
                   </div>
                   <span className="text-[9px] font-mono text-zinc-800">NODAL_ID: 0x{Math.floor(Math.random()*1000)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 text-center"
        >
          <button className="text-[10px] font-mono text-zinc-600 hover:text-white transition-colors uppercase tracking-[0.5em] group">
            View All Archives <span className="inline-block group-hover:translate-x-2 transition-transform">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
