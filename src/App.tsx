/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { weddingConfig } from '../weddingConfig';
import { EntranceCurtain } from './components/EntranceCurtain';
import { HeroInvitation } from './components/HeroInvitation';
import { ScratchReveal } from './components/ScratchReveal';
import { WeddingEvents } from './components/WeddingEvents';
import { VenueSection } from './components/VenueSection';
import { Footer } from './components/Footer';

function getInitialOpenState(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [isCurtainOpen, setIsCurtainOpen] = useState<boolean>(getInitialOpenState);
  const [curtainKey, setCurtainKey] = useState<number>(0);

  const handleCurtainComplete = useCallback(() => {
    setIsCurtainOpen(true);
  }, []);

  const handleReplayCurtain = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setCurtainKey((prev) => prev + 1);
    setIsCurtainOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#FCFBF7] text-[#172A20]">
        <EntranceCurtain
          key={curtainKey}
          config={weddingConfig}
          isOpen={isCurtainOpen}
          onComplete={handleCurtainComplete}
        />

        <main aria-hidden={!isCurtainOpen}>
          <HeroInvitation config={weddingConfig} isRevealed={isCurtainOpen} />
          <ScratchReveal config={weddingConfig} />
          <WeddingEvents config={weddingConfig} />
          <VenueSection config={weddingConfig} />
        </main>

        <Footer config={weddingConfig} onReplayCurtain={handleReplayCurtain} />
      </div>
    </MotionConfig>
  );
}
