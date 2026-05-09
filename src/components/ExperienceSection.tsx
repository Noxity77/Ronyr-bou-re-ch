import { motion } from 'motion/react';
import { useAppSounds } from '../hooks/useSound';

export default function ExperienceSection() {
  const { playHover } = useAppSounds();

  const timeline = [
    {
      year: 'PRE-2024',
      title: 'School Life',
      desc: 'Recently passed school, surviving exams and making memories with friends.',
      status: 'COMPLETED'
    },
    {
      year: '2022-NOW',
      title: 'Gaming Journey',
      desc: 'Countless hours in Valorant and Discord. Building connections through gaming.',
      status: 'EVOLVING'
    },
    {
      year: '2023-NOW',
      title: 'Web Dev Learning',
      desc: 'Exploring the digital landscape. Learning React and modern web technologies.',
      status: 'ACTIVE'
    },
    {
      year: '2025-NEXT',
      title: 'College Transition',
      desc: 'Entering a new phase of life. Trying to find the fun in higher education.',
      status: 'PENDING'
    }
  ];

  return (
    <section className="py-32 px-4 bg-zinc-950/50">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-display font-bold text-center mb-24 text-white tracking-widest uppercase">Timeline_Nodes</h2>
        
        <div className="relative">
          {/* Vertical line with glow */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-zinc-900 -translate-x-1/2">
            <motion.div 
              className="w-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 2 }}
            />
          </div>

          <div className="space-y-32">
            {timeline.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                onMouseEnter={playHover}
                className={`relative flex items-center justify-between ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Content Card */}
                <div className="w-[42%]">
                  <div className="glass-card p-8 border-white/5 hover:border-white/10 transition-all hover:scale-[1.02]">
                    <span className="text-accent-purple font-mono text-[10px] tracking-[0.3em] uppercase mb-2 block">{item.year}</span>
                    <h4 className="text-xl font-bold text-white mb-4 tracking-tight">{item.title}</h4>
                    <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
                    <div className="mt-6 flex items-center gap-2">
                       <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                       <span className="text-[9px] font-mono text-zinc-600 tracking-widest">{item.status}</span>
                    </div>
                  </div>
                </div>

                {/* Center Node */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 z-10">
                   <div className="w-full h-full rounded-full bg-black border border-white relative">
                      <motion.div 
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 rounded-full bg-white/20 blur-[4px]"
                      />
                   </div>
                </div>

                <div className="w-[42%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
