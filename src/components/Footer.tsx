import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { WeddingConfig } from '../../weddingConfig';
import { StarDivider } from './Ornaments';

interface FooterProps {
  config: WeddingConfig;
  onReplayCurtain: () => void;
}

export function Footer({ config, onReplayCurtain }: FooterProps) {
  return (
    <footer className="bg-ivory-texture relative w-full px-4 pb-16 pt-6 text-center sm:px-8 sm:pb-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-md"
      >
        <StarDivider widthClass="w-36" className="mb-8" />

        <p lang="ar" className="font-arabic text-[32px] leading-relaxed text-[#0B3B24] sm:text-[38px]">
          {config.footer.arabicBlessing}
        </p>

        <p className="mt-1 font-serif-luxury text-sm italic text-[#526157]">
          {config.footer.arabicTranslation}
        </p>

        <p className="mt-6 font-script text-[40px] leading-tight text-gold-foil sm:text-[48px]">
          {config.primaryShortName}
          <span className="mx-2 text-[30px]">&amp;</span>
          {config.secondaryShortName}
        </p>

        <p className="mt-2 font-serif-luxury text-xs tracking-[0.26em] text-[#7D6C46] uppercase">
          {config.weddingDateDisplay} &middot; {config.weddingDateBsDisplay} BS
        </p>

        <button
          type="button"
          onClick={onReplayCurtain}
          className="mt-8 inline-flex items-center gap-2 font-serif-luxury text-xs font-medium tracking-[0.18em] text-[#7B6940] uppercase underline decoration-[#C9A24B]/40 underline-offset-4 transition-colors hover:text-[#0B3B24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Replay Opening Curtain</span>
        </button>
      </motion.div>
    </footer>
  );
}
