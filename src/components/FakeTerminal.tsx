import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppSounds } from '../hooks/useSound';
import { Terminal as TerminalIcon, X, ChevronRight } from 'lucide-react';

export default function FakeTerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [logs, setLogs] = useState<string[]>(['SESSION_START: OK', 'SYSTEM_CORE: LOADED', 'ACCESSING_IDENTITY_HUB...']);
  const [input, setInput] = useState('');
  const { playHover, playClick, playSuccess } = useAppSounds();
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const commands: Record<string, () => void> = {
    '/matrix': () => setLogs(prev => [...prev, 'INITIALIZING_MATRIX_STREAM...', 'DATA_DECRYTION_IN_PROGRESS...', 'SUCCESS: RED_PILL_SELECTED']),
    '/hack': () => setLogs(prev => [...prev, 'BREACHING_FIREWALL...', 'ACCESSING_MAINFRAME...', 'ENCRYPTION_BYPASSED', 'GREETINGS_USER_77']),
    '/system': () => setLogs(prev => [...prev, `OS: NOX_CYBER_V2`, `KERNEL: 7.2.1-GOLD`, `UPTIME: ${Math.floor(performance.now()/1000)}s`]),
    'clear': () => setLogs(['TERMINAL_CLEARED']),
    'help': () => setLogs(prev => [...prev, 'AVAILABLE_CMDS: /matrix, /hack, /system, clear, help']),
  };

  const handleCommand = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && input.trim()) {
      const cmd = input.trim().toLowerCase();
      setLogs(prev => [...prev, `> ${input}`]);
      
      if (commands[cmd]) {
        commands[cmd]();
        playSuccess();
      } else {
        setLogs(prev => [...prev, `UNKNOWN_CMD: ${cmd}`]);
      }
      
      setInput('');
      playClick();
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-32 right-12 flex items-center gap-3 glass px-4 py-2 rounded-full border-white/10 text-[10px] uppercase font-mono tracking-widest text-zinc-500 hover:text-white hover:border-white/20 transition-all z-40 group"
      >
        <TerminalIcon size={12} className="group-hover:animate-pulse" />
        Terminal_Root
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-2xl h-[400px] glass border-white/10 flex flex-col overflow-hidden rounded-xl"
            >
              <div className="p-3 bg-white/5 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-orange-500/20 border border-orange-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                  <span className="ml-4 text-[10px] font-mono text-zinc-500 tracking-widest uppercase">system://terminal/root</span>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white"><X size={16}/></button>
              </div>

              <div className="flex-1 p-6 font-mono text-sm overflow-y-auto space-y-1">
                {logs.map((log, i) => (
                  <div key={i} className={log.startsWith('>') ? 'text-white' : 'text-zinc-500'}>
                    {log}
                  </div>
                ))}
                <div ref={logsEndRef} />
              </div>

              <div className="p-4 bg-white/[0.02] border-t border-white/5 flex items-center gap-3">
                <ChevronRight size={16} className="text-accent-purple" />
                <input 
                  autoFocus
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleCommand}
                  className="bg-transparent border-none outline-none flex-1 text-white font-mono text-sm placeholder:text-zinc-800"
                  placeholder="Enter command (try 'help')..."
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
