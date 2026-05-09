import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { useAI } from '../hooks/useAI';
import { useAppSounds } from '../hooks/useSound';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import { cn } from '../lib/utils';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: "Hello! I'm Noxity's digital consciousness. Ask me anything about Omar." }
  ]);
  const { askAI, loading } = useAI();
  const { playHover, playClick, playSuccess } = useAppSounds();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    playClick();

    const response = await askAI(userMessage, messages.slice(-5).map(m => ({ role: m.role, parts: [{ text: m.text }] })));
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    playSuccess();
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-6 w-96 max-w-[calc(100vw-4rem)] h-[500px] glass-card flex flex-col border-white/10 shadow-[0_32px_64px_rgba(0,0,0,0.5)]"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-purple/20 flex items-center justify-center text-accent-purple border border-accent-purple/30">
                  <Bot size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">NOX_ASSIST</h4>
                  <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">Core AI Link</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:text-white text-zinc-500 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide"
            >
              {messages.map((m, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: m.role === 'user' ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={cn(
                    "flex flex-col gap-1 max-w-[85%]",
                    m.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <span className="text-[9px] text-zinc-600 font-mono uppercase tracking-widest">
                    {m.role === 'user' ? 'Client' : 'Nexus'}
                  </span>
                  <div className={cn(
                    "px-4 py-2 rounded-2xl text-sm leading-relaxed",
                    m.role === 'user' 
                      ? "bg-white text-black font-medium" 
                      : "bg-zinc-900 text-zinc-300 border border-white/5"
                  )}>
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex gap-1 items-center p-2">
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 h-1 bg-zinc-600 rounded-full" />
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1 h-1 bg-zinc-600 rounded-full" />
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1 h-1 bg-zinc-600 rounded-full" />
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/5 flex gap-2">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask Noxity..."
                className="flex-1 bg-zinc-900/50 border border-white/5 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-white/20 transition-all text-white placeholder:text-zinc-600"
              />
              <button 
                onClick={handleSend}
                disabled={loading}
                className="p-2 bg-white text-black rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onMouseEnter={playHover}
        onClick={() => {
          setIsOpen(!isOpen);
          playClick();
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-[0_16px_32px_rgba(0,0,0,0.3)] border border-white/10"
      >
        <MessageSquare size={24} />
        <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-10 pointer-events-none" />
      </motion.button>
    </div>
  );
}
