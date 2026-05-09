import { motion } from 'motion/react';
import { useAppSounds } from '../hooks/useSound';
import { Cpu, Gamepad2, Code, Brain } from 'lucide-react';

export default function SkillsSection() {
  const { playHover } = useAppSounds();

  const skills = [
    { name: 'Gaming', level: 100, icon: Gamepad2, color: 'text-white' },
    { name: 'Web Development', level: 90, icon: Code, color: 'text-accent-purple' },
    { name: 'Creativity', level: 95, icon: Brain, color: 'text-white' },
    { name: 'Communication', level: 85, icon: Cpu, color: 'text-white' },
  ];

  return (
    <section id="skills" className="py-32 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-24 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl font-display font-black tracking-tighter text-white">SKILL SETS</h2>
            <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-[0.4em] mt-4">Enhanced Cognitive Abilities</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onMouseEnter={playHover}
              className="glass-card p-8 group border-white/5 hover:border-white/20 transition-all hover:-translate-y-2"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-6">
                  <div className={`p-4 rounded-2xl bg-zinc-900 border border-white/5 ${skill.color}`}>
                    <skill.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold tracking-tight text-white">{skill.name}</h4>
                    <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">LEVEL {skill.level} / MAX</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-mono font-bold text-white tracking-tighter">{skill.level}%</span>
                </div>
              </div>

              <div className="relative h-[6px] bg-zinc-900 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-zinc-500 to-white relative"
                >
                  <div className="absolute top-0 right-0 w-8 h-full bg-white blur-sm opacity-50" />
                </motion.div>
              </div>

              <div className="mt-8 flex items-center justify-between">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className={`w-1 h-3 rounded-full ${i <= skill.level/20 ? 'bg-accent-purple shadow-[0_0_8px_var(--color-accent-purple-glow)]' : 'bg-zinc-800'}`} />
                  ))}
                </div>
                <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest">
                  Skill_Activated: ACTIVE
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
