import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import { SITE_CONTENT } from './data/content';
import { musicController } from './utils/audioController';
import { Navigation } from './components/Navigation';
import { OpeningExperience } from './sections/OpeningExperience';
import { HeroSection } from './sections/HeroSection';
import { MemoriesSection } from './sections/MemoriesSection';
import { PoemSection } from './sections/PoemSection';
import { UnsaidSection } from './sections/UnsaidSection';
import { ReasonsSection } from './sections/ReasonsSection';
import { LetterSection } from './sections/LetterSection';
import { CelebrationSection } from './sections/CelebrationSection';
import { SurpriseSection } from './sections/SurpriseSection';

export function App() {
  const [showOpening, setShowOpening] = useState(true);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  // Lock background scroll while the opening envelope screen is visible
  useEffect(() => {
    if (showOpening) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showOpening]);

  const handleToggleMusic = async () => {
    const nextState = await musicController.toggle(SITE_CONTENT.music.src);
    setIsPlayingMusic(nextState);
  };

  const handleStartMusicIfIdle = async () => {
    if (!isPlayingMusic) {
      await musicController.play(SITE_CONTENT.music.src);
      setIsPlayingMusic(true);
    }
  };

  const handleReplayOpening = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowOpening(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] selection:bg-[var(--accent-primary)]/20">
        {/* Section 1: Opening Envelope Experience */}
        <OpeningExperience
          isVisible={showOpening}
          onComplete={() => setShowOpening(false)}
        />

        {/* Minimal Single-Page Navigation + Music Control */}
        <Navigation
          isPlayingMusic={isPlayingMusic}
          onToggleMusic={handleToggleMusic}
        />

        {/* Main Single-Page Emotional Journey */}
        <main>
          {/* Section 2: Hero */}
          <HeroSection />

          {/* Section 3: Journey of Beautiful Memories */}
          <MemoriesSection />

          {/* Section 4: A Poem for Maa */}
          <PoemSection />

          {/* Section 5: Things I Never Say Enough */}
          <UnsaidSection />

          {/* Section 6: A Thousand Reasons */}
          <ReasonsSection />

          {/* Section 7: A Beautiful Letter */}
          <LetterSection />

          {/* Section 8: Birthday Celebration */}
          <CelebrationSection />

          {/* Section 9: The Final Hidden Surprise */}
          <SurpriseSection
            isPlayingMusic={isPlayingMusic}
            onStartMusicIfIdle={handleStartMusicIfIdle}
          />
        </main>

        {/* Minimal Footer */}
        <footer className="bg-[var(--bg-main)] border-t border-[var(--border-subtle)] py-10 px-4 text-center">
          <div className="max-w-3xl mx-auto flex flex-col items-center gap-3">
            <Heart
              className="w-4 h-4 text-[var(--accent-primary)] fill-[var(--accent-primary)]/25"
              aria-hidden="true"
            />
            <p className="font-heading italic text-lg sm:text-xl text-[var(--text-primary)]">
              {SITE_CONTENT.footer.text}
            </p>
            <button
              type="button"
              onClick={handleReplayOpening}
              className="mt-1 inline-flex items-center justify-center gap-1.5 font-body text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors py-2.5 px-4 min-h-[44px] cursor-pointer rounded-full"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Replay Opening Envelope</span>
            </button>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default App;
