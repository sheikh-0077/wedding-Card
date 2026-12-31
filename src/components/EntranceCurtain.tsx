import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { WeddingConfig } from '../../weddingConfig';
import { CornerLotus } from './Ornaments';

type RevealPhase = 'closed' | 'unzipping' | 'parting' | 'silk' | 'done';

interface EntranceCurtainProps {
  config: WeddingConfig;
  isOpen: boolean;
  onComplete: () => void;
}

const ZIPPER_TEETH = Array.from({ length: 82 }, (_, i) => i);

/**
 * Full-viewport luxury entrance screen:
 * 1. Center ivory-and-gold seal fades out
 * 2. Metallic gold zipper smoothly unzips vertically from top to bottom
 * 3. Deep emerald damask panels part to expose shimmering champagne-gold silk curtains
 * 4. Champagne-gold silk curtains glide smoothly left & right, unveiling the invitation
 */
export function EntranceCurtain({ config, isOpen, onComplete }: EntranceCurtainProps) {
  const [phase, setPhase] = useState<RevealPhase>(isOpen ? 'done' : 'closed');

  useEffect(() => {
    if (isOpen && phase === 'closed') {
      setPhase('done');
    } else if (!isOpen && phase === 'done') {
      setPhase('closed');
    }
  }, [isOpen, phase]);

  useEffect(() => {
    if (phase === 'done') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  const handleOpen = useCallback(() => {
    if (phase !== 'closed') return;
    setPhase('unzipping');

    // Stage 2: Emerald panels begin parting right as the zipper reaches the bottom
    window.setTimeout(() => setPhase('parting'), 920);
    // Stage 3: Champagne-gold silk curtains glide open left and right
    window.setTimeout(() => setPhase('silk'), 1550);
    // Stage 4: Unmount overlay and unlock main invitation
    window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 2650);
  }, [phase, onComplete]);

  if (phase === 'done') {
    return null;
  }

  const emeraldParted = phase === 'parting' || phase === 'silk';
  const silkOpen = phase === 'silk';
  const showZipper = phase === 'closed' || phase === 'unzipping';
  const isUnzipping = phase === 'unzipping';

  return (
    <div
      data-testid="entrance-curtain"
      data-phase={phase}
      className="fixed inset-0 z-50 overflow-hidden select-none"
      aria-modal="true"
      role="dialog"
      aria-label="Wedding Invitation Opening Screen"
    >
      {/* Layer 1 (Back): Champagne-Gold Shimmering Silk Curtains */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={{ x: silkOpen ? '-104%' : '0%' }}
        transition={{ duration: 1.08, ease: [0.65, 0, 0.35, 1] }}
        className="silk-curtain-left absolute inset-y-0 left-0 w-1/2"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#062C1B]/20 via-transparent to-[#062C1B]/30" />
        <div className="absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-[#F8EBC6] via-[#C9A24B] to-[#8E6C22]" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ x: '0%' }}
        animate={{ x: silkOpen ? '104%' : '0%' }}
        transition={{ duration: 1.08, ease: [0.65, 0, 0.35, 1] }}
        className="silk-curtain-right absolute inset-y-0 right-0 w-1/2"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#062C1B]/20 via-transparent to-[#062C1B]/30" />
        <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-[#F8EBC6] via-[#C9A24B] to-[#8E6C22]" />
      </motion.div>

      {/* Subtle gold seam monogram glint seen briefly when emerald panels part over the silk */}
      <AnimatePresence>
        {phase === 'parting' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 0.9, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.45 }}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 flex items-center justify-center"
          >
            <div className="text-center drop-shadow-[0_4px_18px_rgba(6,44,27,0.45)]">
              <p className="font-arabic text-3xl text-[#062C1B] sm:text-4xl">{config.bismillahArabic}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Layer 2 (Front): Deep Emerald Damask Split Panels */}
      <motion.div
        aria-hidden="true"
        initial={{ x: '0%', opacity: 1 }}
        animate={{
          x: emeraldParted ? '-102%' : '0%',
          opacity: silkOpen ? 0 : 1,
        }}
        transition={{ duration: 0.92, ease: [0.68, 0, 0.25, 1] }}
        className="bg-emerald-damask absolute inset-y-0 left-0 w-1/2 shadow-[8px_0_32px_rgba(0,0,0,0.45)]"
      >
        {/* Outer gold hairline border (left half) */}
        <div className="pointer-events-none absolute inset-y-3 left-3 right-0 border-y border-l border-[#C9A24B]/65 sm:inset-y-5 sm:left-5" />
        <div className="pointer-events-none absolute inset-y-[18px] left-[18px] right-0 border-y border-l border-[#E2C275]/30 sm:inset-y-7 sm:left-7" />
        <CornerLotus className="absolute left-3.5 top-3.5 opacity-80 sm:left-5 sm:top-5" color="#E2C275" />
        <CornerLotus
          className="absolute bottom-3.5 left-3.5 -scale-y-100 opacity-80 sm:bottom-5 sm:left-5"
          color="#E2C275"
        />
        {/* Seam bevel line */}
        <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-[#9A782C] via-[#E2C275] to-[#9A782C]" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ x: '0%', opacity: 1 }}
        animate={{
          x: emeraldParted ? '102%' : '0%',
          opacity: silkOpen ? 0 : 1,
        }}
        transition={{ duration: 0.92, ease: [0.68, 0, 0.25, 1] }}
        className="bg-emerald-damask absolute inset-y-0 right-0 w-1/2 shadow-[-8px_0_32px_rgba(0,0,0,0.45)]"
      >
        {/* Outer gold hairline border (right half) */}
        <div className="pointer-events-none absolute inset-y-3 left-0 right-3 border-y border-r border-[#C9A24B]/65 sm:inset-y-5 sm:right-5" />
        <div className="pointer-events-none absolute inset-y-[18px] left-0 right-[18px] border-y border-r border-[#E2C275]/30 sm:inset-y-7 sm:right-7" />
        <CornerLotus
          className="absolute right-3.5 top-3.5 -scale-x-100 opacity-80 sm:right-5 sm:top-5"
          color="#E2C275"
        />
        <CornerLotus
          className="absolute bottom-3.5 right-3.5 -scale-x-100 -scale-y-100 opacity-80 sm:bottom-5 sm:right-5"
          color="#E2C275"
        />
        {/* Seam bevel line */}
        <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-[#9A782C] via-[#E2C275] to-[#9A782C]" />
      </motion.div>

      {/* Center Fine Gold Zipper Track + Unzipping Reveal Seam */}
      <AnimatePresence>
        {showZipper && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-8 -translate-x-1/2"
          >
            {/* Opening champagne-gold silk slit behind the descending zipper pull */}
            <motion.div
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{
                scaleY: isUnzipping ? 1 : 0,
                opacity: isUnzipping ? 1 : 0,
              }}
              transition={{ duration: 0.88, ease: [0.4, 0, 0.2, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-gradient-to-r from-[#8E6C22] via-[#F4E3AE] to-[#8E6C22] shadow-[0_0_24px_rgba(226,194,117,0.75)]"
            />

            {/* Closed interlocking gold zipper teeth */}
            <motion.div
              animate={{ opacity: isUnzipping ? 0.3 : 0.96 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-y-0 left-1/2 flex w-[12px] -translate-x-1/2 flex-col justify-between bg-[#052315]/80 px-[1px] py-1"
            >
              {ZIPPER_TEETH.map((idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <span
                    key={idx}
                    className={`block h-[3px] w-[6px] rounded-[0.5px] bg-gradient-to-r from-[#8E6C22] via-[#F2DC9B] to-[#B98F38] shadow-[0_0.5px_1px_rgba(0,0,0,0.5)] ${
                      isLeft ? 'self-start' : 'self-end'
                    }`}
                  />
                );
              })}
            </motion.div>

            {/* Metallic Gold Zipper Slider / Pull Tab descending smoothly top-to-bottom */}
            <motion.div
              initial={{ y: '-6vh', opacity: 0 }}
              animate={
                isUnzipping
                  ? { y: '104vh', opacity: [0, 1, 1, 0.9] }
                  : { y: '-6vh', opacity: 0 }
              }
              transition={{ duration: 0.9, ease: [0.38, 0.02, 0.2, 1] }}
              className="absolute left-1/2 top-0 -translate-x-1/2"
            >
              <svg width="34" height="58" viewBox="0 0 34 58" fill="none">
                <defs>
                  <linearGradient id="zipPullGold" x1="0" y1="0" x2="34" y2="58" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F8EBC6" />
                    <stop offset="35%" stopColor="#C9A24B" />
                    <stop offset="70%" stopColor="#9A782C" />
                    <stop offset="100%" stopColor="#E2C275" />
                  </linearGradient>
                </defs>
                {/* Slider carriage */}
                <path
                  d="M7 2H27L24 22H10L7 2Z"
                  fill="url(#zipPullGold)"
                  stroke="#5C4412"
                  strokeWidth="0.8"
                />
                <rect x="13" y="6" width="8" height="10" rx="2" fill="#062C1B" fillOpacity="0.45" />
                {/* Sculpted pendant pull tab */}
                <path
                  d="M17 19C12 19 9 23 9 29C9 39 13 50 17 55C21 50 25 39 25 29C25 23 22 19 17 19Z"
                  fill="url(#zipPullGold)"
                  stroke="#5C4412"
                  strokeWidth="0.9"
                />
                <ellipse cx="17" cy="34" rx="3" ry="6" fill="#062C1B" fillOpacity="0.4" />
              </svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Center Circular Ivory & Gold Seal Badge + TAP TO OPEN */}
      <AnimatePresence>
        {phase === 'closed' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.86 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6"
          >
            <button
              type="button"
              onClick={handleOpen}
              aria-label={`Open wedding invitation for ${config.primaryName} and ${config.secondaryName}`}
              className="group relative flex flex-col items-center gap-6 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C275] focus-visible:ring-offset-4 focus-visible:ring-offset-[#062C1B]"
            >
              {/* Ambient soft radial aura behind the seal */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-[58%] rounded-full bg-[#E2C275]/18 blur-2xl transition-opacity duration-500 group-hover:bg-[#E2C275]/28"
              />

              {/* Circular Ivory Wax/Seal Medallion */}
              <span className="relative flex h-52 w-52 items-center justify-center rounded-full border-[2.5px] border-[#C9A24B] bg-[#FCFBF7] shadow-[0_20px_50px_rgba(0,0,0,0.45),0_0_0_6px_rgba(6,44,27,0.6),0_0_0_7px_rgba(226,194,117,0.55)] transition-transform duration-300 ease-out group-hover:scale-[1.03] group-active:scale-[0.98] sm:h-60 sm:w-60">
                {/* Inner concentric gold filigree ring */}
                <span
                  aria-hidden="true"
                  className="absolute inset-2.5 rounded-full border border-[#C9A24B]/65"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-[15px] rounded-full border border-dashed border-[#C9A24B]/45"
                />

                {/* Seal Contents */}
                <span className="relative flex flex-col items-center justify-center px-5 text-center">
                  <span className="font-arabic text-3xl leading-none text-[#0B3B24] sm:text-4xl">
                    {config.arabicInitials}
                  </span>

                  <span
                    aria-hidden="true"
                    className="my-2.5 h-px w-16 bg-gradient-to-r from-transparent via-[#C9A24B] to-transparent"
                  />

                  <span className="font-script flex flex-col items-center leading-[1.08] text-gold-foil">
                    <span className="text-[28px] sm:text-[32px]">{config.primaryShortName}</span>
                    <span className="text-[17px] text-[#B98F38] sm:text-[19px]">&amp;</span>
                    <span className="text-[28px] sm:text-[32px]">{config.secondaryShortName}</span>
                  </span>

                  <span className="mt-1.5 font-serif-luxury text-[10.5px] font-semibold tracking-[0.2em] text-[#4B5A50] uppercase">
                    {config.weddingDateDisplay}
                  </span>
                </span>
              </span>

              {/* Spaced uppercase gold serif TAP TO OPEN with quiet emerald backing so seam never crosses text */}
              <span className="rounded-full border border-[#C9A24B]/35 bg-[#062C1B]/92 px-5 py-1.5 font-display-serif text-xs font-medium tracking-[0.38em] text-[#E8CD82] shadow-[0_8px_20px_rgba(0,0,0,0.35)] backdrop-blur-[2px] transition-all duration-300 group-hover:border-[#E2C275]/65 group-hover:tracking-[0.42em] group-hover:text-[#F8EBC6] sm:text-[13px]">
                TAP TO OPEN
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
