export function IslamicStar({
  size = 18,
  color = '#C9A24B',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2L14.9 9.1L22 12L14.9 14.9L12 22L9.1 14.9L2 12L9.1 9.1L12 2Z"
        stroke={color}
        strokeWidth="1.2"
        fill={color}
        fillOpacity="0.18"
      />
      <rect
        x="8.2"
        y="8.2"
        width="7.6"
        height="7.6"
        transform="rotate(45 12 12)"
        stroke={color}
        strokeWidth="1"
        fill={color}
        fillOpacity="0.28"
      />
      <circle cx="12" cy="12" r="1.4" fill={color} />
    </svg>
  );
}

export function StarDivider({
  tone = 'gold',
  widthClass = 'w-44',
  className = '',
}: {
  tone?: 'gold' | 'bright';
  widthClass?: string;
  className?: string;
}) {
  const lineColor = tone === 'bright' ? 'from-transparent via-[#E2C275]/75 to-transparent' : 'from-transparent via-[#C9A24B]/70 to-transparent';
  const starColor = tone === 'bright' ? '#E2C275' : '#C9A24B';

  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex items-center justify-center gap-3 ${widthClass} ${className}`}
    >
      <span className={`h-px flex-1 bg-gradient-to-r ${lineColor}`} />
      <IslamicStar size={16} color={starColor} className="shrink-0" />
      <span className={`h-px flex-1 bg-gradient-to-l ${lineColor}`} />
    </div>
  );
}

export function CornerLotus({
  className = '',
  color = '#C9A24B',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 2H26C19 2 14 7 14 14C7 14 2 19 2 26V2Z" stroke={color} strokeWidth="0.9" strokeOpacity="0.65" />
      <path d="M6 6H18C13 6 10 9 10 14C10 10 6 10 6 18V6Z" stroke={color} strokeWidth="0.7" strokeOpacity="0.45" />
      <path d="M2 2L13 13" stroke={color} strokeWidth="0.8" strokeOpacity="0.55" />
      <circle cx="15" cy="15" r="2" fill={color} fillOpacity="0.7" />
      <path d="M2 34C6 30 6 24 10 22" stroke={color} strokeWidth="0.75" strokeOpacity="0.45" />
      <path d="M34 2C30 6 24 6 22 10" stroke={color} strokeWidth="0.75" strokeOpacity="0.45" />
    </svg>
  );
}
