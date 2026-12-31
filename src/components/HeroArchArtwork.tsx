/**
 * Detailed vector Mughal/Islamic architectural archway framing artwork:
 * - Brushed gold cusped ogee pointed arch with arabesque border lines
 * - Top hanging brass lantern with swaying warm inner candle glow
 * - Ivory white rose clusters & deep emerald leaves
 * - Flanking cypress trees
 * - Tiered carved marble stone water fountain with animated shimmering water
 */

export function HangingLantern() {
  return (
    <div
      aria-hidden="true"
      className="animate-lantern-sway pointer-events-none mx-auto flex w-16 justify-center"
    >
      <svg width="62" height="102" viewBox="0 0 72 128" fill="none">
        <defs>
          <linearGradient id="lanternGold" x1="12" y1="20" x2="60" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F6E6B4" />
            <stop offset="35%" stopColor="#C9A24B" />
            <stop offset="70%" stopColor="#8E6C22" />
            <stop offset="100%" stopColor="#E2C275" />
          </linearGradient>
          <radialGradient id="lanternCore" cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor="#FFF7DA" />
            <stop offset="45%" stopColor="#F2CA6B" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#C9A24B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Suspension chain */}
        <line x1="36" y1="0" x2="36" y2="28" stroke="#B68E35" strokeWidth="1.4" strokeDasharray="3 2" />
        <circle cx="36" cy="29" r="3" stroke="url(#lanternGold)" strokeWidth="1.3" fill="none" />

        {/* Ambient glow halo */}
        <circle cx="36" cy="74" r="31" fill="url(#lanternCore)" className="animate-lantern-glow" />

        {/* Top finial & dome */}
        <path d="M36 32L39 39H33L36 32Z" fill="url(#lanternGold)" />
        <path
          d="M23 51C23 43 29 38 36 38C43 38 49 43 49 51H23Z"
          fill="url(#lanternGold)"
          stroke="#7A5B19"
          strokeWidth="0.7"
        />
        <rect x="20" y="50" width="32" height="4" rx="1.5" fill="url(#lanternGold)" />

        {/* Lantern glowing chamber */}
        <path
          d="M22 54H50L46 92H26L22 54Z"
          fill="#FFF4CC"
          fillOpacity="0.88"
          stroke="url(#lanternGold)"
          strokeWidth="1.8"
        />
        {/* Filigree arches inside glass */}
        <path d="M29 92V66C29 61 32 58 36 58C40 58 43 61 43 66V92" stroke="#C9A24B" strokeWidth="1.1" fill="none" />
        <path d="M36 54V92" stroke="#C9A24B" strokeWidth="0.8" strokeOpacity="0.7" />
        {/* Warm flame */}
        <path
          d="M36 69C33.5 73 33 77 36 80C39 77 38.5 73 36 69Z"
          fill="#E8A938"
          className="animate-lantern-glow"
        />
        <circle cx="36" cy="76" r="2.2" fill="#FFFDF2" />

        {/* Base collar & tassel */}
        <rect x="23" y="92" width="26" height="4" rx="1.5" fill="url(#lanternGold)" />
        <path d="M27 96H45L39 104H33L27 96Z" fill="url(#lanternGold)" />
        <line x1="36" y1="104" x2="36" y2="117" stroke="#C9A24B" strokeWidth="1.4" />
        <circle cx="36" cy="119" r="3" fill="url(#lanternGold)" />
      </svg>
    </div>
  );
}

export function RoseCluster({
  flip = false,
  className = '',
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      width="112"
      height="82"
      viewBox="0 0 112 82"
      fill="none"
      aria-hidden="true"
      className={`${flip ? '-scale-x-100' : ''} ${className}`}
    >
      {/* Emerald foliage leaves */}
      <path d="M12 58C4 46 8 30 22 24C22 39 20 52 12 58Z" fill="#184C33" />
      <path d="M22 52C16 40 24 22 42 18C38 33 34 46 22 52Z" fill="#236041" />
      <path d="M40 62C46 48 64 40 80 42C68 56 54 62 40 62Z" fill="#1B5237" />
      <path d="M52 54C62 42 78 36 96 42C80 54 66 58 52 54Z" fill="#2B6B49" />
      <path d="M26 66C14 68 6 62 4 54C16 54 24 58 26 66Z" fill="#236041" />
      {/* Subtle gold botanical sprig */}
      <path d="M62 34C74 22 86 16 102 14" stroke="#C9A24B" strokeWidth="1" strokeOpacity="0.7" />
      <circle cx="84" cy="19" r="2" fill="#E2C275" />
      <circle cx="96" cy="15" r="1.6" fill="#E2C275" />
      <circle cx="72" cy="26" r="1.5" fill="#C9A24B" />

      {/* Main Ivory White Rose */}
      <g transform="translate(36, 44)">
        <circle cx="0" cy="0" r="16" fill="#F5F0E4" stroke="#D9C7A3" strokeWidth="0.6" />
        <path d="M-12 -4C-10 -12 4 -14 11 -6C14 2 8 11 -2 12C-10 11 -14 4 -12 -4Z" fill="#FCFBF7" />
        <path d="M-8 -5C-4 -10 6 -9 8 -2C9 4 3 8 -3 7C-8 6 -10 0 -8 -5Z" fill="#EFE8D7" />
        <path d="M-5 -2C-3 -6 3 -6 5 -2C6 2 2 5 -2 4C-5 3 -6 0 -5 -2Z" fill="#FCFBF7" />
        <path d="M-2.5 -1C-1 -3 2 -3 3 -0.5C3 1.5 0.5 3 -1.5 2C-2.8 1.2 -3 0 -2.5 -1Z" fill="#E5D5B4" />
      </g>

      {/* Secondary Ivory Rose */}
      <g transform="translate(62, 54)">
        <circle cx="0" cy="0" r="11.5" fill="#F2ECE0" stroke="#D9C7A3" strokeWidth="0.5" />
        <path d="M-8 -3C-6 -9 4 -9 8 -3C9 3 4 8 -2 8C-7 7 -9 2 -8 -3Z" fill="#FCFBF7" />
        <path d="M-4.5 -2C-2.5 -5.5 3 -5.5 4.5 -1.5C5 2 1.5 4.5 -2 3.8C-4.5 3 -5 0 -4.5 -2Z" fill="#EAE0CA" />
        <circle cx="0" cy="0" r="2" fill="#DFCEAA" />
      </g>

      {/* Rosebud */}
      <g transform="translate(17, 38) rotate(-25)">
        <ellipse cx="0" cy="0" rx="6" ry="7.5" fill="#FAF6EC" stroke="#D9C7A3" strokeWidth="0.5" />
        <path d="M-5 2C-2 6 2 6 5 2C2 8 -2 8 -5 2Z" fill="#236041" />
      </g>
    </svg>
  );
}

export function CypressTree({ height = 104, className = '' }: { height?: number; className?: string }) {
  return (
    <svg
      width={Math.round(height * 0.32)}
      height={height}
      viewBox="0 0 36 112"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="cypressGrad" x1="0" y1="0" x2="36" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#266343" />
          <stop offset="52%" stopColor="#0E4028" />
          <stop offset="100%" stopColor="#062C1B" />
        </linearGradient>
      </defs>
      {/* Trunk */}
      <rect x="16" y="92" width="4" height="16" rx="1" fill="#5D462C" />
      {/* Slender Mediterranean cypress silhouette */}
      <path
        d="M18 4C16 14 12 24 11 38C9 52 6 66 8 79C9 87 13 94 18 94C23 94 27 87 28 79C30 66 27 52 25 38C24 24 20 14 18 4Z"
        fill="url(#cypressGrad)"
      />
      {/* Highlight wisps */}
      <path
        d="M18 10C15 26 13 48 13 78"
        stroke="#4D8A67"
        strokeWidth="1.2"
        strokeOpacity="0.4"
        strokeLinecap="round"
      />
      <path
        d="M21 30C23 44 23 64 21 82"
        stroke="#052013"
        strokeWidth="1.4"
        strokeOpacity="0.35"
        strokeLinecap="round"
      />
      {/* Subtle planter rim */}
      <path d="M12 106H24L22.5 111H13.5L12 106Z" fill="#CFC4AE" stroke="#B69B66" strokeWidth="0.7" />
    </svg>
  );
}

export function TieredFountain() {
  return (
    <svg
      width="176"
      height="92"
      viewBox="0 0 176 92"
      fill="none"
      aria-hidden="true"
      className="mx-auto block"
    >
      <defs>
        <linearGradient id="stoneGrad" x1="0" y1="0" x2="0" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5F1E7" />
          <stop offset="55%" stopColor="#E1D8C5" />
          <stop offset="100%" stopColor="#C4B89E" />
        </linearGradient>
        <linearGradient id="waterPool" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#A9C9C1" />
          <stop offset="50%" stopColor="#DCECE7" />
          <stop offset="100%" stopColor="#9BC0B7" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="88" cy="84" rx="76" ry="6" fill="#C9A24B" fillOpacity="0.14" />

      {/* Center water jet arcs */}
      <path d="M88 18C81 10 71 14 68 33" stroke="#9AC2BA" strokeWidth="1.3" strokeOpacity="0.85" fill="none" />
      <path d="M88 18C95 10 105 14 108 33" stroke="#9AC2BA" strokeWidth="1.3" strokeOpacity="0.85" fill="none" />
      <path d="M88 20C84 14 78 18 76 33" stroke="#EEF7F5" strokeWidth="0.9" fill="none" />
      <path d="M88 20C92 14 98 18 100 33" stroke="#EEF7F5" strokeWidth="0.9" fill="none" />

      {/* Animated cascading drops */}
      <circle cx="67" cy="36" r="1.4" fill="#CBE3DD" className="animate-water-drop" />
      <circle cx="109" cy="36" r="1.4" fill="#CBE3DD" className="animate-water-drop" style={{ animationDelay: '0.5s' }} />
      <circle cx="48" cy="54" r="1.5" fill="#CBE3DD" className="animate-water-drop" style={{ animationDelay: '0.25s' }} />
      <circle cx="128" cy="54" r="1.5" fill="#CBE3DD" className="animate-water-drop" style={{ animationDelay: '0.9s' }} />

      {/* Finial spout */}
      <path d="M85 20H91L89.5 34H86.5L85 20Z" fill="url(#stoneGrad)" stroke="#C9A24B" strokeWidth="0.6" />
      <ellipse cx="88" cy="19" rx="3.2" ry="1.8" fill="#DFC378" />

      {/* Upper Tier Basin */}
      <path d="M62 33H114C111 42 100 46 88 46C76 46 65 42 62 33Z" fill="url(#stoneGrad)" stroke="#BFA878" strokeWidth="0.8" />
      <ellipse cx="88" cy="33" rx="26" ry="3.2" fill="url(#waterPool)" />

      {/* Upper pedestal */}
      <path d="M82 46H94L97 56H79L82 46Z" fill="url(#stoneGrad)" stroke="#C9B895" strokeWidth="0.6" />

      {/* Middle cascading water */}
      <path d="M64 36C56 42 51 50 49 62" stroke="#B7D6CE" strokeWidth="1.2" strokeOpacity="0.8" fill="none" />
      <path d="M112 36C120 42 125 50 127 62" stroke="#B7D6CE" strokeWidth="1.2" strokeOpacity="0.8" fill="none" />

      {/* Middle Tier Basin */}
      <path d="M40 54H136C131 64 112 68 88 68C64 68 45 64 40 54Z" fill="url(#stoneGrad)" stroke="#BFA878" strokeWidth="0.8" />
      <ellipse cx="88" cy="54" rx="48" ry="4" fill="url(#waterPool)" />

      {/* Lower Pool Base */}
      <ellipse cx="88" cy="70" rx="68" ry="6.5" fill="url(#waterPool)" stroke="#C9A24B" strokeWidth="1" />
      <path d="M20 70H156L151 82C136 86 112 88 88 88C64 88 40 86 25 82L20 70Z" fill="url(#stoneGrad)" stroke="#BFA878" strokeWidth="0.9" />
      {/* Gold trim band along lower stone rim */}
      <path d="M24 75C48 79 128 79 152 75" stroke="#C9A24B" strokeWidth="0.7" strokeOpacity="0.65" />

      {/* Shimmering ripple ellipses */}
      <ellipse cx="88" cy="70" rx="34" ry="2.2" stroke="#FFFFFF" strokeWidth="0.8" strokeOpacity="0.75" className="animate-water-ripple" />
      <ellipse cx="88" cy="70" rx="52" ry="3.4" stroke="#FFFFFF" strokeWidth="0.6" strokeOpacity="0.5" className="animate-water-ripple" style={{ animationDelay: '0.8s' }} />
    </svg>
  );
}

/**
 * Full ornate Mughal pointed archway SVG overlay matching the proportions of
 * the hero invitation card.
 */
export function MughalArchFrame() {
  return (
    <svg
      viewBox="0 0 600 840"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="archGoldStroke" x1="0" y1="0" x2="600" y2="840" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9A782C" />
          <stop offset="28%" stopColor="#E2C275" />
          <stop offset="52%" stopColor="#C9A24B" />
          <stop offset="78%" stopColor="#F0DA9B" />
          <stop offset="100%" stopColor="#9A782C" />
        </linearGradient>
        <linearGradient id="archFillSoft" x1="300" y1="0" x2="300" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B3B24" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#C9A24B" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Outer rectangular luxury border */}
      <rect x="12" y="12" width="576" height="816" rx="10" stroke="url(#archGoldStroke)" strokeWidth="2" />
      <rect x="20" y="20" width="560" height="800" rx="6" stroke="#C9A24B" strokeWidth="0.8" strokeOpacity="0.55" />

      {/* Subtle spandrel tint above the arch */}
      <path
        d="M20 20H580V220C556 170 520 132 468 112C410 90 348 76 300 40C252 76 190 90 132 112C80 132 44 170 20 220V20Z"
        fill="url(#archFillSoft)"
      />

      {/* Main Mughal pointed cusped ogee archway */}
      <path
        d="M44 796V240C44 188 76 144 128 120C148 111 164 108 178 116C188 94 214 78 244 82C264 62 286 48 300 38C314 48 336 62 356 82C386 78 412 94 422 116C436 108 452 111 472 120C524 144 556 188 556 240V796"
        stroke="url(#archGoldStroke)"
        strokeWidth="2.6"
      />
      {/* Delicate inner parallel arch line */}
      <path
        d="M54 796V244C54 196 84 156 132 132C150 124 164 122 178 129C189 107 214 91 244 95C264 76 286 62 300 52C314 62 336 76 356 95C386 91 411 107 422 129C436 122 450 124 468 132C516 156 546 196 546 244V796"
        stroke="#C9A24B"
        strokeWidth="0.95"
        strokeOpacity="0.65"
      />

      {/* Arch crown finial */}
      <path d="M300 24L306 36H294L300 24Z" fill="#C9A24B" />
      <circle cx="300" cy="21" r="2.2" fill="#E2C275" />

      {/* Side arch pillar caps */}
      <rect x="38" y="242" width="22" height="5" rx="2" fill="url(#archGoldStroke)" />
      <rect x="540" y="242" width="22" height="5" rx="2" fill="url(#archGoldStroke)" />
      <rect x="38" y="790" width="22" height="6" rx="1.5" fill="url(#archGoldStroke)" />
      <rect x="540" y="790" width="22" height="6" rx="1.5" fill="url(#archGoldStroke)" />

      {/* Corner arabesque rosettes (top left & top right) */}
      <g opacity="0.72" stroke="#C9A24B" strokeWidth="0.9">
        <path d="M30 48C56 48 80 38 96 28" />
        <path d="M30 72C66 72 94 56 122 32" />
        <circle cx="54" cy="54" r="7" />
        <circle cx="54" cy="54" r="2.4" fill="#C9A24B" />

        <path d="M570 48C544 48 520 38 504 28" />
        <path d="M570 72C534 72 506 56 478 32" />
        <circle cx="546" cy="54" r="7" />
        <circle cx="546" cy="54" r="2.4" fill="#C9A24B" />
      </g>

      {/* Bottom framing gold line */}
      <line x1="20" y1="804" x2="580" y2="804" stroke="#C9A24B" strokeWidth="0.9" strokeOpacity="0.6" />
    </svg>
  );
}
