import { motion } from 'framer-motion';
import type { WeddingConfig } from '../../weddingConfig';
import { GoldenParticles } from './GoldenParticles';
import {
  MughalArchFrame,
  HangingLantern,
  RoseCluster,
  CypressTree,
  TieredFountain,
} from './HeroArchArtwork';
import { StarDivider } from './Ornaments';

interface HeroInvitationProps {
  config: WeddingConfig;
  isRevealed: boolean;
}

export function HeroInvitation({ config, isRevealed }: HeroInvitationProps) {
  return (
    <section
      id="invitation"
      className="bg-ivory-texture relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-6 sm:px-8 sm:py-8 lg:py-10"
    >
      <GoldenParticles variant="ivory" />

      {/* Subtle architectural side wings on wide desktop viewports for balanced editorial presence */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute inset-y-12 left-10 w-px bg-gradient-to-b from-transparent via-[#C9A24B]/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute inset-y-12 right-10 w-px bg-gradient-to-b from-transparent via-[#C9A24B]/35 to-transparent"
      />

      {/* Centered Luxury Mughal Arch Invitation Card */}
      <motion.div
        initial={{ opacity: 0.92, y: 18 }}
        animate={{ opacity: 1, y: isRevealed ? 0 : 12 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto w-full max-w-[600px] overflow-hidden rounded-[18px] bg-[#FCFBF7] shadow-[0_28px_80px_rgba(6,44,27,0.12),0_4px_20px_rgba(201,162,75,0.12)]"
      >
        {/* Subtle parchment cream radial center wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#FFFFFF_0%,#FAF6EC_65%,#F3EBDA_100%)]"
        />

        {/* Ornate Mughal/Islamic Pointed Archway Frame */}
        <MughalArchFrame />

        {/* Floral Rose Clusters framing the upper shoulders */}
        <RoseCluster className="pointer-events-none absolute -left-2 top-[70px] z-10 w-20 opacity-95 sm:left-3 sm:top-[82px] sm:w-28" />
        <RoseCluster
          flip
          className="pointer-events-none absolute -right-2 top-[70px] z-10 w-20 opacity-95 sm:right-3 sm:top-[82px] sm:w-28"
        />

        {/* Content Column Inside the Arch */}
        <div className="relative z-10 flex flex-col items-center px-10 pb-3 pt-7 text-center sm:px-14 sm:pt-8">
          {/* Hanging Golden Lantern centered from the arch apex */}
          <div className="-mt-3 mb-1 sm:-mt-4">
            <HangingLantern />
          </div>

          {/* Bismillah Calligraphy */}
          <p
            lang="ar"
            className="font-arabic text-[26px] leading-[1.4] text-[#0B3B24] sm:text-[34px]"
          >
            {config.bismillahArabic}
          </p>

          <p className="mt-1 max-w-[235px] font-serif-luxury text-[14.5px] italic leading-relaxed text-[#46564C] sm:max-w-md sm:text-[15.5px]">
            {config.bismillahTranslation}
          </p>

          <StarDivider widthClass="w-32" className="my-3.5 sm:my-4" />

          {/* Greeting Script honoring the sample card */}
          <p className="font-serif-luxury text-[11px] font-semibold tracking-[0.28em] text-[#8E6C22] uppercase">
            {config.greetingScript}
          </p>

          <p className="mt-2 max-w-[260px] font-serif-luxury text-[14.5px] leading-relaxed text-[#34443A] sm:max-w-sm sm:text-[15.5px]">
            {config.openingBlurb}
          </p>

          {/* Couple Names in Large Brushed Gold Script */}
          <div className="my-4 flex flex-col items-center sm:my-5">
            <h1 className="font-script text-[38px] leading-[1.12] text-gold-foil sm:text-[52px] [text-wrap:balance]">
              {config.primaryName}
            </h1>

            {/* Heart Weds Ornament (echoes the heart weds emblem on the sample card) */}
            <div className="my-2 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A24B]" />
              <div className="relative flex h-10 w-13 items-center justify-center">
                <svg
                  width="52"
                  height="40"
                  viewBox="0 0 56 44"
                  fill="none"
                  aria-hidden="true"
                  className="absolute inset-0"
                >
                  <path
                    d="M28 40C28 40 6 26.8 6 14C6 7.4 11.4 2.5 17.5 2.5C21.8 2.5 25.5 4.8 28 8.4C30.5 4.8 34.2 2.5 38.5 2.5C44.6 2.5 50 7.4 50 14C50 26.8 28 40 28 40Z"
                    stroke="#C9A24B"
                    strokeWidth="1.35"
                    fill="#FCFBF7"
                  />
                </svg>
                <span className="relative -mt-1 font-serif-luxury text-[14px] italic font-semibold text-[#0B3B24]">
                  weds
                </span>
              </div>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C9A24B]" />
            </div>

            <p className="font-script text-[38px] leading-[1.12] text-gold-foil sm:text-[52px] [text-wrap:balance]">
              {config.secondaryName}
            </p>
          </div>

          {/* Formal Invitation Note */}
          <p className="max-w-[270px] font-serif-luxury text-[14.5px] leading-[1.62] text-[#35463C] sm:max-w-md sm:text-[16px]">
            {config.invitationNote}
          </p>

          {/* Garden Courtyard Base: Cypress Trees, White Roses & Tiered Water Fountain */}
          <div className="relative mt-5 flex w-full items-end justify-between px-0 pb-2 sm:mt-6 sm:px-2">
            <div className="flex items-end">
              <CypressTree height={88} className="w-6 sm:w-8" />
              <RoseCluster className="-ml-4 -mb-1 w-14 sm:w-18" />
            </div>

            <div className="mx-auto flex-1 px-1">
              <TieredFountain />
            </div>

            <div className="flex items-end">
              <RoseCluster flip className="-mr-4 -mb-1 w-14 sm:w-18" />
              <CypressTree height={88} className="w-6 sm:w-8" />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
