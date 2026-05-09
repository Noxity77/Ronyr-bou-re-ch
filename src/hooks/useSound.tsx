import { createContext, useContext, ReactNode } from 'react';
import useSound from 'use-sound';

interface SoundContextType {
  playHover: () => void;
  playClick: () => void;
  playTransition: () => void;
  playSuccess: () => void;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export function SoundProvider({ children }: { children: ReactNode }) {
  // Using public CDN for small sci-fi UI sounds
  const [playHover] = useSound('https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3', { volume: 0.1 });
  const [playClick] = useSound('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3', { volume: 0.2 });
  const [playTransition] = useSound('https://assets.mixkit.co/active_storage/sfx/2560/2560-preview.mp3', { volume: 0.15 });
  const [playSuccess] = useSound('https://assets.mixkit.co/active_storage/sfx/2577/2577-preview.mp3', { volume: 0.2 });

  return (
    <SoundContext.Provider value={{ playHover, playClick, playTransition, playSuccess }}>
      {children}
    </SoundContext.Provider>
  );
}

export const useAppSounds = () => {
  const context = useContext(SoundContext);
  if (!context) throw new Error('useAppSounds must be used within SoundProvider');
  return context;
};
