/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { SoundProvider } from './hooks/useSound';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import FunZone from './components/FunZone';
import CommunitySection from './components/CommunitySection';
import MusicPlayer from './components/MusicPlayer';
import FakeTerminal from './components/FakeTerminal';
import AIAssistant from './components/AIAssistant';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <SoundProvider>
      <div className="relative min-h-screen">
        <AnimatePresence mode="wait">
          {loading ? (
            <SplashScreen onComplete={() => setLoading(false)} />
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <div className="grain" />
              <Navbar />
              
              <main>
                <HeroSection />
                <AboutSection />
                <SkillsSection />
                <ExperienceSection />
                <ProjectsSection />
                <FunZone />
                <CommunitySection />
              </main>

              <Footer />
              
              {/* Overlays */}
              <MusicPlayer />
              <FakeTerminal />
              <AIAssistant />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SoundProvider>
  );
}

function Footer() {
  return (
    <footer className="py-20 px-8 border-t border-white/5 flex flex-col items-center gap-12">
      <div className="flex flex-col items-center gap-4 text-center">
        <h2 className="text-4xl font-display font-bold tracking-tighter text-white">NOXITY</h2>
        <p className="text-zinc-600 font-mono text-[10px] uppercase tracking-[0.5em]">Neural Network // Identity Point</p>
      </div>
      
      <div className="flex flex-wrap justify-center gap-12 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
        <div className="flex flex-col gap-4">
          <span className="text-zinc-700">COORD_X: 74.22</span>
          <span className="text-zinc-700">COORD_Y: 12.84</span>
        </div>
        <div className="flex flex-col gap-4">
          <span className="text-zinc-700">VERSION: 2.0.4-NEXUS</span>
          <span className="text-zinc-700">STATUS: OPTIMIZED</span>
        </div>
      </div>

      <div className="text-zinc-800 text-[10px] font-mono tracking-widest">
        &copy; {new Date().getFullYear()} NOXITY. ALL_RIGHTS_RESERVED.
      </div>
    </footer>
  )
}
