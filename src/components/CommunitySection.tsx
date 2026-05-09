import { motion } from 'motion/react';
import { useAppSounds } from '../hooks/useSound';
import { Send, Image, MessageSquare, Share2 } from 'lucide-react';

export default function CommunitySection() {
  const { playHover, playClick } = useAppSounds();

  const posts = [
    {
      user: 'Xeno_77',
      time: '2h ago',
      content: 'Just checked out the new cyberpunk UI updates. Absolutely mental.',
      likes: 12,
      comments: 4
    },
    {
      user: 'Nexus_Droid',
      time: '5h ago',
      content: 'Anyone down for Valorant customs tonight? Looking for 2 more.',
      likes: 8,
      comments: 11
    }
  ];

  return (
    <section id="community" className="py-32 px-4 relative">
       <div className="container mx-auto max-w-4xl">
         <div className="flex items-center gap-6 mb-16">
            <h2 className="text-4xl font-display font-bold text-white tracking-tighter">COMMUNITY</h2>
            <div className="flex-1 h-[1px] bg-zinc-900" />
            <span className="text-[10px] text-zinc-600 font-mono tracking-widest uppercase">P2P_FEED</span>
         </div>

         <div className="space-y-8">
            {/* Input card */}
            <div className="glass-card p-6 border-white/5">
               <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-700">
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
                       <Share2 size={24} />
                    </motion.div>
                  </div>
                  <div className="flex-1">
                    <textarea 
                      placeholder="Broadcast to the nexus..."
                      className="w-full bg-transparent border-none outline-none text-white resize-none h-20 placeholder:text-zinc-700"
                    />
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                       <div className="flex gap-4">
                          <button onClick={playClick} className="text-zinc-500 hover:text-white transition-colors"><Image size={18} /></button>
                          <button onClick={playClick} className="text-zinc-500 hover:text-white transition-colors"><MessageSquare size={18} /></button>
                       </div>
                       <button 
                         onClick={playClick}
                         className="px-6 py-2 bg-white text-black text-[11px] font-bold uppercase rounded-full hover:scale-105 active:scale-95 transition-all"
                       >
                         Broadcast
                       </button>
                    </div>
                  </div>
               </div>
            </div>

            {/* Feed */}
            {posts.map((post, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onMouseEnter={playHover}
                className="glass-card p-8 border-white/5 hover:border-white/10 transition-all"
              >
                <div className="flex justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-zinc-900 border border-white/5" />
                    <div>
                      <h5 className="text-sm font-bold text-white tracking-tight">{post.user}</h5>
                      <span className="text-[9px] text-zinc-600 font-mono tracking-widest uppercase">{post.time}</span>
                    </div>
                  </div>
                </div>
                <p className="text-zinc-400 leading-relaxed mb-6">
                  {post.content}
                </p>
                <div className="flex gap-6 pt-6 border-t border-white/5">
                   <div className="flex items-center gap-2 text-xs text-zinc-600 cursor-pointer hover:text-white transition-colors">
                      <Heart size={14} className="text-zinc-600" />
                      <span>{post.likes}</span>
                   </div>
                   <div className="flex items-center gap-2 text-xs text-zinc-600 cursor-pointer hover:text-white transition-colors">
                      <CommentIcon size={14} className="text-zinc-600" />
                      <span>{post.comments}</span>
                   </div>
                </div>
              </motion.div>
            ))}
         </div>
       </div>
    </section>
  );
}

function Heart({ size, className }: { size: number, className: string }) {
  return <Share2 size={size} className={className} />; // UI placeholder
}

function CommentIcon({ size, className }: { size: number, className: string }) {
  return <MessageSquare size={size} className={className} />;
}
