import { motion } from 'framer-motion';
import { MoonStar, Sparkles, Compass, UtensilsCrossed, Phone, MapPin } from 'lucide-react';
import type { WeddingConfig, WeddingEventIcon } from '../../weddingConfig';
import { GoldenParticles } from './GoldenParticles';
import { StarDivider } from './Ornaments';

interface WeddingEventsProps {
  config: WeddingConfig;
}

function EventIconGlyph({ icon }: { icon: WeddingEventIcon }) {
  const iconClass = 'h-5 w-5 text-[#9A782C]';
  switch (icon) {
    case 'mosque':
      return <MoonStar className={iconClass} strokeWidth={1.6} />;
    case 'barat':
      return <Sparkles className={iconClass} strokeWidth={1.6} />;
    case 'carriage':
      return <Compass className={iconClass} strokeWidth={1.6} />;
    case 'walima':
      return <UtensilsCrossed className={iconClass} strokeWidth={1.6} />;
    default:
      return <Sparkles className={iconClass} strokeWidth={1.6} />;
  }
}

export function WeddingEvents({ config }: WeddingEventsProps) {
  return (
    <section
      id="events"
      className="bg-emerald-damask relative w-full overflow-hidden px-4 py-20 text-[#FCFBF7] sm:px-8 sm:py-28"
    >
      <GoldenParticles variant="emerald" />

      {/* Top and bottom delicate gold hairline edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A24B]/65 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C9A24B]/65 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <h2 className="font-display-serif text-[26px] font-medium tracking-[0.26em] text-gold-bright uppercase sm:text-[32px]">
            {config.eventsHeading}
          </h2>
          <StarDivider tone="bright" widthClass="w-40" className="mt-4 mb-10 sm:mb-12" />
        </motion.div>

        {/* Vertical Stack of Centered Cream/Ivory Event Cards */}
        <div className="flex flex-col gap-5 sm:gap-6">
          {config.events.map((event, index) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center gap-4 rounded-2xl border border-[#C9A24B]/55 bg-[#FCFBF7] px-5 py-5 text-[#172A20] shadow-[0_16px_40px_rgba(0,0,0,0.28)] sm:gap-6 sm:px-8 sm:py-6"
            >
              {/* Left Circular Gold-Outlined Icon */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C9A24B] bg-[#F7F3E9] sm:h-14 sm:w-14">
                <EventIconGlyph icon={event.icon} />
              </div>

              {/* Centered Event Details */}
              <div className="min-w-0 flex-1 pr-2 text-center sm:pr-14">
                <h3 className="font-display-serif text-[20px] font-semibold leading-snug text-[#0B3B24] sm:text-[22px]">
                  {event.name}
                </h3>

                <p className="mt-1 font-serif-luxury text-[15.5px] font-medium text-[#36473C] sm:text-[16.5px]">
                  <span>{event.dayOfWeek}, {event.dateDisplay}</span>
                  <span aria-hidden="true" className="mx-2 text-[#C9A24B]">|</span>
                  <span>{event.timeDisplay}</span>
                </p>

                <p className="mt-0.5 font-serif-luxury text-sm italic text-[#695B3E]">
                  BS {event.bsDate}
                  {event.note ? (
                    <>
                      <span aria-hidden="true" className="mx-2 text-[#C9A24B]/80">&middot;</span>
                      <span>{event.note}</span>
                    </>
                  ) : null}
                </p>

                {event.location ? (
                  <p className="mt-1 inline-flex items-center justify-center gap-1.5 font-serif-luxury text-[14.5px] font-medium text-[#0B3B24]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9A782C]" strokeWidth={1.8} aria-hidden="true" />
                    <span>{event.location}</span>
                  </p>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Host Credits & Best Compliments (preserving the sample card's exact family details) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 pt-10 text-center"
        >
          <StarDivider tone="bright" widthClass="w-52" className="mb-10" />

          {/* Invitation By plaque */}
          <div className="mx-auto max-w-md rounded-2xl border border-[#C9A24B]/55 bg-[#062C1B]/65 px-6 py-7 backdrop-blur-sm">
            <p className="font-display-serif text-[11px] font-medium tracking-[0.32em] text-[#E2C275] uppercase">
              {config.invitationByLabel}
            </p>
            <p className="mt-2 font-display-serif text-[23px] font-medium tracking-[0.04em] text-gold-bright sm:text-[26px]">
              {config.invitationByName}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[15px] text-[#E9DFC6]">
              <Phone className="h-3.5 w-3.5 text-[#E2C275]" aria-hidden="true" />
              {config.contacts.map((c, idx) => (
                <span key={c.phone} className="inline-flex items-center gap-4">
                  <a
                    href={`tel:${c.phone}`}
                    className="font-serif-luxury tracking-wider tabular-nums transition-colors hover:text-[#F6E6B4] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E2C275]"
                  >
                    {c.label}
                  </a>
                  {idx < config.contacts.length - 1 && (
                    <span aria-hidden="true" className="text-[#C9A24B]">/</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Best Compliments From */}
          <div className="mx-auto mt-10 max-w-xl">
            <p className="font-display-serif text-[11px] font-medium tracking-[0.32em] text-[#E2C275] uppercase">
              {config.complimentsLabel}
            </p>
            <p className="mt-3 font-serif-luxury text-[16.5px] leading-relaxed text-[#F5EFE0] sm:text-[18px]">
              {config.complimentsNames}
            </p>
            <p className="mt-5 font-serif-luxury text-[15.5px] italic text-[#E2C275]">
              {config.closingBlessingNote}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
