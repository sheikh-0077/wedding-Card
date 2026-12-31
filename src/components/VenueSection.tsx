import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import type { WeddingConfig } from '../../weddingConfig';
import { GoldenParticles } from './GoldenParticles';
import { StarDivider } from './Ornaments';

interface VenueSectionProps {
  config: WeddingConfig;
}

export function VenueSection({ config }: VenueSectionProps) {
  return (
    <section
      id="venue"
      className="bg-ivory-texture relative w-full overflow-hidden px-4 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28"
    >
      <GoldenParticles variant="ivory" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-[460px]"
      >
        {/* Arched Venue Card with Thin Gold Border and Soft Golden Outer Glow */}
        <div className="relative rounded-t-[240px] rounded-b-[20px] border border-[#C9A24B]/80 bg-[#FCFBF7] px-8 pb-12 pt-20 text-center shadow-[0_0_48px_rgba(201,162,75,0.2),0_20px_50px_rgba(6,44,27,0.08)] sm:px-12 sm:pb-14 sm:pt-24">
          {/* Inner hairline arch */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-t-[230px] rounded-b-[14px] border border-[#C9A24B]/35"
          />

          <p className="relative font-display-serif text-xs font-medium tracking-[0.34em] text-[#9A782C] uppercase">
            {config.venue.label}
          </p>

          <h2 className="relative mt-4 font-display-serif text-[22px] font-medium leading-snug tracking-[0.06em] text-[#0B3B24] sm:text-[26px] [text-wrap:balance]">
            {config.venue.name}
          </h2>

          <StarDivider widthClass="w-32" className="relative my-6" />

          <address className="relative not-italic font-serif-luxury text-[16.5px] leading-relaxed text-[#3B4C42] sm:text-[17.5px]">
            <p>{config.venue.addressLine1}</p>
            <p className="mt-1 tabular-nums text-[#59685E]">{config.venue.addressLine2}</p>
          </address>

          <a
            href={config.venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-8 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#0E4A2E] to-[#062C1B] px-8 py-3 font-serif-luxury text-[15px] font-semibold tracking-[0.08em] text-[#F4E6C1] shadow-[0_10px_24px_rgba(6,44,27,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(6,44,27,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FCFBF7]"
          >
            <MapPin className="h-4 w-4 text-[#E2C275]" strokeWidth={1.9} aria-hidden="true" />
            <span>{config.venue.ctaLabel}</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
