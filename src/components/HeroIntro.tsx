import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroIntroProps {
  framerUrl?: string;
  onEnter: () => void;
}

const DEFAULT_FRAMER_URL = 'https://smooth-symptoms-034746.framer.app';

export const HeroIntro: React.FC<HeroIntroProps> = ({
  framerUrl = DEFAULT_FRAMER_URL,
  onEnter,
}) => {
  return (
    <motion.section
      id="hero-intro"
      aria-label="Schermata introduttiva"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      style={{ clipPath: 'inset(0)' }}
      className="fixed inset-0 z-50 h-[100dvh] w-screen overflow-hidden bg-[#0A0A0A]"
    >
      {/*
        Load the original Framer template directly so it always renders reliably
        across dev, shared preview, desktop, and mobile. Extending the bottom edge
        140px past the clipped viewport (with -40px top offset for balanced framing)
        guarantees the fixed 58px "Made in Framer" badge stays completely outside
        every screen (82px+ below the bottom edge) while preserving native scrolling
        and original animations.
      */}
      <iframe
        src={framerUrl}
        title="Esperienza introduttiva EvoPlan"
        style={{ height: 'calc(100% + 180px)', top: '-40px' }}
        className="pointer-events-auto absolute inset-x-0 block w-full border-0 bg-[#0A0A0A]"
        allow="accelerometer; autoplay; fullscreen; gyroscope"
        loading="eager"
      />

      {/* Minimalist white CTA centered at the bottom with safe-area support */}
      <div className="pointer-events-auto absolute bottom-[max(2rem,env(safe-area-inset-bottom))] left-1/2 z-20 -translate-x-1/2">
        <button
          type="button"
          onClick={onEnter}
          aria-label="Entra nel sito"
          className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-semibold tracking-[0.2em] text-[#0A0A0A] uppercase shadow-lg transition-all duration-200 hover:bg-neutral-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] whitespace-nowrap shrink-0"
        >
          <span>ENTRA</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </motion.section>
  );
};
