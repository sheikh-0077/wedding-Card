import type { CSSProperties } from 'react';

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
}

const PARTICLES: ParticleSpec[] = [
  { id: 1, left: '6%', top: '18%', size: 3, duration: '11s', delay: '0s', drift: '14px', opacity: 0.55 },
  { id: 2, left: '14%', top: '62%', size: 2.5, duration: '9.5s', delay: '2.1s', drift: '-10px', opacity: 0.45 },
  { id: 3, left: '23%', top: '34%', size: 4, duration: '13s', delay: '1.2s', drift: '18px', opacity: 0.5 },
  { id: 4, left: '34%', top: '78%', size: 2.5, duration: '10.2s', delay: '4.4s', drift: '10px', opacity: 0.42 },
  { id: 5, left: '46%', top: '24%', size: 3, duration: '12s', delay: '3s', drift: '-14px', opacity: 0.48 },
  { id: 6, left: '58%', top: '68%', size: 3.5, duration: '11.4s', delay: '0.8s', drift: '16px', opacity: 0.52 },
  { id: 7, left: '67%', top: '19%', size: 2.5, duration: '9.8s', delay: '5.1s', drift: '-12px', opacity: 0.4 },
  { id: 8, left: '76%', top: '54%', size: 4, duration: '12.6s', delay: '1.8s', drift: '14px', opacity: 0.55 },
  { id: 9, left: '84%', top: '82%', size: 3, duration: '10.8s', delay: '3.7s', drift: '-16px', opacity: 0.46 },
  { id: 10, left: '92%', top: '32%', size: 2.5, duration: '11.8s', delay: '2.5s', drift: '-10px', opacity: 0.44 },
  { id: 11, left: '19%', top: '88%', size: 3, duration: '13.5s', delay: '0.4s', drift: '12px', opacity: 0.4 },
  { id: 12, left: '42%', top: '50%', size: 2, duration: '8.9s', delay: '4.9s', drift: '8px', opacity: 0.36 },
  { id: 13, left: '72%', top: '38%', size: 2.5, duration: '10.4s', delay: '6.2s', drift: '-11px', opacity: 0.42 },
  { id: 14, left: '88%', top: '64%', size: 3, duration: '12.2s', delay: '1.5s', drift: '15px', opacity: 0.48 },
];

interface GoldenParticlesProps {
  variant?: 'ivory' | 'emerald';
  className?: string;
}

/**
 * Lightweight, compositor-only drifting gold dust sparkles.
 * Uses deterministic positions so renders stay stable with zero layout thrash.
 */
export function GoldenParticles({ variant = 'ivory', className = '' }: GoldenParticlesProps) {
  const isEmerald = variant === 'emerald';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {PARTICLES.map((p) => {
        const style: CSSProperties = {
          left: p.left,
          top: p.top,
          width: `${p.size}px`,
          height: `${p.size}px`,
          background: isEmerald
            ? 'radial-gradient(circle, #F6E6B4 0%, #E2C275 45%, rgba(201,162,75,0) 75%)'
            : 'radial-gradient(circle, #DFBC68 0%, #C9A24B 48%, rgba(201,162,75,0) 78%)',
          boxShadow: isEmerald ? '0 0 8px rgba(242, 214, 138, 0.55)' : '0 0 6px rgba(201, 162, 75, 0.32)',
          ['--p-duration' as string]: p.duration,
          ['--p-delay' as string]: p.delay,
          ['--p-drift' as string]: p.drift,
          ['--p-opacity' as string]: isEmerald ? Math.min(0.75, p.opacity + 0.16) : p.opacity,
        };

        return (
          <span
            key={p.id}
            style={style}
            className="animate-gold-dust absolute rounded-full opacity-0"
          />
        );
      })}
    </div>
  );
}
