import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import type { WeddingConfig } from '../../weddingConfig';
import { calculateCountdown, formatTwoDigits, type CountdownParts } from '../utils/countdown';
import { calculateClearedRatio, shouldAutoReveal } from '../utils/scratchMath';
import { GoldenParticles } from './GoldenParticles';
import { StarDivider } from './Ornaments';

interface ScratchRevealProps {
  config: WeddingConfig;
}

const CANVAS_ASPECT = 0.92; // height / width matching our heart path viewBox

function buildHeartPath(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.beginPath();
  // Smooth symmetric heart centered inside [0..w, 0..h]
  ctx.moveTo(w * 0.5, h * 0.91);
  ctx.bezierCurveTo(w * 0.12, h * 0.68, w * 0.02, h * 0.42, w * 0.06, h * 0.25);
  ctx.bezierCurveTo(w * 0.11, h * 0.06, w * 0.34, h * 0.02, w * 0.5, h * 0.21);
  ctx.bezierCurveTo(w * 0.66, h * 0.02, w * 0.89, h * 0.06, w * 0.94, h * 0.25);
  ctx.bezierCurveTo(w * 0.98, h * 0.42, w * 0.88, h * 0.68, w * 0.5, h * 0.91);
  ctx.closePath();
}

function paintGoldFoilHeart(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, w, h);

  // Clip strictly to heart silhouette
  buildHeartPath(ctx, w, h);
  ctx.clip();

  // Multi-stop metallic brushed gold gradient
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#B88D34');
  grad.addColorStop(0.2, '#E6C97B');
  grad.addColorStop(0.42, '#C8A047');
  grad.addColorStop(0.62, '#F4E3AE');
  grad.addColorStop(0.82, '#B68A31');
  grad.addColorStop(1, '#DFBE6B');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Fine horizontal brushed-metal texture lines
  ctx.globalAlpha = 0.12;
  for (let y = 0; y < h; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? '#FFF7DB' : '#6F5215';
    ctx.fillRect(0, y, w, 1);
  }

  // Diagonal soft specular sheen
  ctx.globalAlpha = 0.28;
  const sheen = ctx.createLinearGradient(w * 0.1, h * 0.08, w * 0.72, h * 0.65);
  sheen.addColorStop(0, 'rgba(255, 252, 238, 0.85)');
  sheen.addColorStop(0.4, 'rgba(255, 252, 238, 0.05)');
  sheen.addColorStop(1, 'rgba(90, 66, 18, 0.25)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  // Fine metallic stipple flecks
  ctx.globalAlpha = 0.24;
  for (let i = 0; i < 160; i += 1) {
    const px = ((i * 73.13) % 100) * 0.01 * w;
    const py = ((i * 41.79) % 100) * 0.01 * h;
    ctx.fillStyle = i % 2 === 0 ? '#FFF8E1' : '#8A6720';
    ctx.fillRect(px, py, 1.4, 1.4);
  }

  // Crisp gold engraved rim stroke
  ctx.globalAlpha = 1;
  buildHeartPath(ctx, w, h);
  ctx.strokeStyle = '#9A782C';
  ctx.lineWidth = Math.max(2, w * 0.012);
  ctx.stroke();

  // Centered etched "Scratch here" label
  ctx.fillStyle = '#533B0B';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `italic 600 ${Math.round(w * 0.092)}px "Cormorant Garamond", Georgia, serif`;
  ctx.fillText('Scratch here', w * 0.5, h * 0.49);

  ctx.fillStyle = 'rgba(83, 59, 11, 0.72)';
  ctx.font = `500 ${Math.round(w * 0.036)}px "Playfair Display", Georgia, serif`;
  ctx.fillText('DRAG TO REVEAL THE DATE', w * 0.5, h * 0.59);

  ctx.restore();
}

export function ScratchReveal({ config }: ScratchRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const moveCounterRef = useRef(0);
  const revealedRef = useRef(false);

  const [isRevealed, setIsRevealed] = useState(false);
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    calculateCountdown(config.weddingDateIso, Date.now())
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(calculateCountdown(config.weddingDateIso, Date.now()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [config.weddingDateIso]);

  const fireCelebrationConfetti = useCallback(() => {
    const el = containerRef.current;
    const rect = el?.getBoundingClientRect();
    const originX = rect ? (rect.left + rect.width / 2) / window.innerWidth : 0.5;
    const originY = rect ? (rect.top + rect.height / 2) / window.innerHeight : 0.5;

    const palette = ['#C9A24B', '#E2C275', '#F6E6B4', '#0B3B24', '#165A3A'];

    try {
      confetti({
        particleCount: 72,
        spread: 78,
        startVelocity: 34,
        origin: { x: originX, y: Math.min(Math.max(originY, 0.25), 0.75) },
        colors: palette,
        ticks: 210,
        scalar: 0.95,
      });

      window.setTimeout(() => {
        confetti({
          particleCount: 42,
          angle: 60,
          spread: 58,
          origin: { x: Math.max(0.1, originX - 0.14), y: Math.min(Math.max(originY, 0.28), 0.78) },
          colors: palette,
        });
        confetti({
          particleCount: 42,
          angle: 120,
          spread: 58,
          origin: { x: Math.min(0.9, originX + 0.14), y: Math.min(Math.max(originY, 0.28), 0.78) },
          colors: palette,
        });
      }, 180);
    } catch {
      // Ignore confetti errors in restricted environments
    }
  }, []);

  const triggerReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setIsRevealed(true);
    fireCelebrationConfetti();
  }, [fireCelebrationConfetti]);

  // Size canvas responsively and repaint foil when not yet revealed
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const drawSized = () => {
      if (revealedRef.current) return;
      const cssWidth = Math.max(220, Math.round(container.getBoundingClientRect().width));
      const cssHeight = Math.round(cssWidth * CANVAS_ASPECT);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(cssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintGoldFoilHeart(ctx, cssWidth, cssHeight);
    };

    drawSized();

    const observer = new ResizeObserver(() => {
      // Avoid clearing mid-stroke on tiny mobile address-bar jitter
      if (!isDrawingRef.current && !revealedRef.current) {
        drawSized();
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  const checkProgress = useCallback(() => {
    if (revealedRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas || canvas.width === 0 || canvas.height === 0) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    // Sample downscaled canvas image for instant 60fps progress checks
    const sampleW = 120;
    const sampleH = Math.round(sampleW * CANVAS_ASPECT);
    const off = document.createElement('canvas');
    off.width = sampleW;
    off.height = sampleH;
    const offCtx = off.getContext('2d');
    if (!offCtx) return;

    offCtx.drawImage(canvas, 0, 0, sampleW, sampleH);
    const data = offCtx.getImageData(0, 0, sampleW, sampleH).data;
    const ratio = calculateClearedRatio(data, sampleW, sampleH, 45, 2);

    if (shouldAutoReveal(ratio, 0.42)) {
      triggerReveal();
    }
  }, [triggerReveal]);

  const scratchAt = useCallback((clientX: number, clientY: number) => {
    if (revealedRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const brushRadius = Math.max(20, rect.width * 0.088);
    ctx.lineWidth = brushRadius * 2;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(x, y, brushRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    lastPointRef.current = { x, y };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealedRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealedRef.current) return;
    scratchAt(e.clientX, e.clientY);
    moveCounterRef.current += 1;
    if (moveCounterRef.current % 6 === 0) {
      checkProgress();
    }
  };

  const handlePointerEnd = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkProgress();
  };

  const countdownItems = [
    { label: 'DAYS', value: formatTwoDigits(countdown.days) },
    { label: 'HOURS', value: formatTwoDigits(countdown.hours) },
    { label: 'MINS', value: formatTwoDigits(countdown.mins) },
    { label: 'SECS', value: formatTwoDigits(countdown.secs) },
  ];

  return (
    <section
      id="reveal"
      className="bg-ivory-texture relative w-full overflow-hidden border-t border-[#C9A24B]/20 px-4 py-20 sm:px-8 sm:py-24"
    >
      <GoldenParticles variant="ivory" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center"
      >
        <h2 className="font-script text-[46px] leading-tight text-gold-foil sm:text-[58px]">
          Scratch to Reveal
        </h2>
        <p className="-mt-1 font-serif-luxury text-lg italic tracking-[0.06em] text-[#4C5C52] sm:text-xl">
          our special day
        </p>

        <StarDivider widthClass="w-36" className="my-6" />

        {/* Gold Heart Scratch-Off Card */}
        <div
          ref={containerRef}
          data-testid="scratch-heart-container"
          data-revealed={isRevealed ? 'true' : 'false'}
          className="relative mx-auto w-full max-w-[330px] select-none"
          style={{ aspectRatio: `1 / ${CANVAS_ASPECT}` }}
        >
          {/* Revealed Heart Underneath */}
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              viewBox="0 0 330 304"
              fill="none"
              aria-hidden="true"
              className="h-full w-full drop-shadow-[0_14px_34px_rgba(201,162,75,0.28)]"
            >
              <defs>
                <linearGradient id="revealedHeartStroke" x1="20" y1="20" x2="310" y2="280" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#9A782C" />
                  <stop offset="48%" stopColor="#E2C275" />
                  <stop offset="100%" stopColor="#9A782C" />
                </linearGradient>
              </defs>
              <path
                d="M165 276.6C39.6 206.7 6.6 127.7 19.8 76C36.3 18.2 112.2 6.1 165 63.8C217.8 6.1 293.7 18.2 310.2 76C323.4 127.7 290.4 206.7 165 276.6Z"
                fill="#FFFFFF"
                stroke="url(#revealedHeartStroke)"
                strokeWidth="3"
              />
              <path
                d="M165 266C48 201 18 128 29 80C44 27 113 16 165 73C217 16 286 27 301 80C312 128 282 201 165 266Z"
                stroke="#C9A24B"
                strokeWidth="0.9"
                strokeOpacity="0.45"
                strokeDasharray="4 3"
              />
            </svg>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-10 pb-8 pt-6 text-center">
              <span className="font-serif-luxury text-xs font-semibold tracking-[0.26em] text-[#9A782C] uppercase">
                You&apos;re Invited!
              </span>
              <span className="mt-1.5 font-script text-[31px] leading-[1.1] text-[#0B3B24] sm:text-[34px]">
                {config.primaryShortName}
                <span className="mx-1 text-[#C9A24B]">&amp;</span>
                {config.secondaryShortName}
              </span>
              <span
                aria-hidden="true"
                className="my-2 h-px w-14 bg-gradient-to-r from-transparent via-[#C9A24B] to-transparent"
              />
              <span className="font-display-serif text-[20px] font-semibold text-gold-foil sm:text-[22px]">
                {config.weddingDateDisplay}
              </span>
              <span className="mt-0.5 font-serif-luxury text-sm italic text-[#4C5C52]">
                {config.weddingDayOfWeek} &middot; {config.weddingDateBsDisplay} BS
              </span>
            </div>
          </div>

          {/* HTML5 Metallic Gold Foil Scratch Overlay */}
          <canvas
            ref={canvasRef}
            data-testid="scratch-canvas"
            aria-label="Scratch this gold heart to reveal the wedding date"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            className={`absolute inset-0 h-full w-full cursor-pointer transition-opacity duration-700 ease-out ${
              isRevealed ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
            style={{ touchAction: 'none' }}
          />
        </div>

        {/* Accessible keyboard/tap fallback control */}
        {!isRevealed ? (
          <button
            type="button"
            onClick={triggerReveal}
            className="mt-3 font-serif-luxury text-sm italic text-[#7B6940] underline decoration-[#C9A24B]/50 underline-offset-4 transition-colors hover:text-[#0B3B24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
          >
            Tap here to reveal directly
          </button>
        ) : (
          <p className="mt-3 font-serif-luxury text-sm italic text-[#0B3B24]">
            Alhamdulillah &mdash; We look forward to celebrating with you!
          </p>
        )}

        {/* Live Countdown Timer */}
        <div className="mt-14 w-full max-w-md sm:mt-16">
          <p className="mb-5 font-display-serif text-xs font-medium tracking-[0.34em] text-[#9A782C] uppercase">
            COUNTING DOWN
          </p>

          <div
            data-testid="countdown-timer"
            aria-live="polite"
            className="grid grid-cols-4 gap-3 sm:gap-4"
          >
            {countdownItems.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center justify-center rounded-xl border border-[#C9A24B]/55 bg-gradient-to-b from-[#0B3B24] to-[#062C1B] px-2 py-4 shadow-[0_12px_28px_rgba(6,44,27,0.2)] sm:py-5"
              >
                <span className="font-display-serif text-[26px] font-medium leading-none tracking-tight text-[#F3DFA8] tabular-nums sm:text-[34px]">
                  {item.value}
                </span>
                <span className="mt-2 font-serif-luxury text-[10px] font-semibold tracking-[0.22em] text-[#C9A24B] uppercase sm:text-[11px]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
