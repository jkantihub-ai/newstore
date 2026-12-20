interface LyfexLogoProps {
  variant?: 'brand' | 'forest' | 'sunset' | 'gold';
  showDomain?: boolean;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

const GRADIENT_STOPS: Record<
  NonNullable<LyfexLogoProps['variant']>,
  { from: string; mid: string; to: string; text: string }
> = {
  brand: { from: '#17116E', mid: '#1D4ED8', to: '#06B6D4', text: '#17116E' },
  forest: { from: '#0B3B2D', mid: '#166534', to: '#34D399', text: '#0B3B2D' },
  sunset: { from: '#6D0F24', mid: '#DC2626', to: '#F59E0B', text: '#6D0F24' },
  gold: { from: '#3F3A2D', mid: '#855814', to: '#EAB308', text: '#422006' },
};

export function LyfexLogo({
  variant = 'brand',
  showDomain = false,
  size = 'md',
  animated = true,
}: LyfexLogoProps) {
  const palette = GRADIENT_STOPS[variant];
  const gradId = `lyfex-prism-${variant}-${size}`;
  const sheenId = `lyfex-sheen-${variant}-${size}`;

  const iconSize =
    size === 'lg' ? 'h-12 w-12 sm:h-14 sm:w-14' : size === 'sm' ? 'h-8 w-8' : 'h-9 w-9 md:h-10 md:w-10';
  const wordSize =
    size === 'lg' ? 'text-2xl sm:text-3xl' : size === 'sm' ? 'text-lg' : 'text-xl md:text-[22px]';

  return (
    <span className="group inline-flex items-center gap-2.5 select-none">
      <span
        className={`relative inline-flex ${iconSize} shrink-0 items-center justify-center ${
          animated ? 'animate-logo-float' : ''
        }`}
      >
        {/* Soft glowing pulse behind the geometric prism */}
        {animated && (
          <span
            aria-hidden="true"
            className="animate-logo-glow pointer-events-none absolute inset-0 rounded-xl blur-md opacity-25"
            style={{
              background: `linear-gradient(135deg, ${palette.from}, ${palette.to})`,
            }}
          />
        )}

        <svg
          viewBox="0 0 100 116"
          className={`relative z-10 h-full w-full transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="15%" y1="95%" x2="85%" y2="5%">
              <stop offset="0%" stopColor={palette.from}>
                {animated && (
                  <animate
                    attributeName="stop-color"
                    values={`${palette.from};${palette.mid};${palette.from}`}
                    dur="6s"
                    repeatCount="indefinite"
                  />
                )}
              </stop>
              <stop offset="52%" stopColor={palette.mid} />
              <stop offset="100%" stopColor={palette.to}>
                {animated && (
                  <animate
                    attributeName="stop-color"
                    values={`${palette.to};${palette.mid};${palette.to}`}
                    dur="6s"
                    repeatCount="indefinite"
                  />
                )}
              </stop>
            </linearGradient>

            <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Outer faceted hexagon-prism frame */}
          <polygon
            points="50,5 92,31 74,92 50,111 8,85 26,24"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />

          {/* Isometric inner faceted ribbons recreating LyfexDigital prism mark */}
          <g fill="none" stroke={`url(#${gradId})`} strokeWidth="4.8" strokeLinejoin="round" strokeLinecap="round">
            <line x1="26" y1="24" x2="50" y2="5" />
            <line x1="50" y1="5" x2="84" y2="39" />
            <line x1="26" y1="24" x2="40" y2="17" />
            <line x1="40" y1="17" x2="77" y2="49" />
            <line x1="16" y1="57" x2="36" y2="27" />
            <line x1="36" y1="27" x2="29" y2="75" />
            <line x1="49" y1="31" x2="39" y2="78" />
            <line x1="63" y1="38" x2="51" y2="85" />
            <line x1="77" y1="49" x2="62" y2="95" />
            <line x1="8" y1="85" x2="50" y2="111" />
            <line x1="16" y1="77" x2="54" y2="99" />
            <line x1="29" y1="75" x2="59" y2="89" />
            <line x1="44" y1="33" x2="67" y2="29" />
            <line x1="39" y1="78" x2="62" y2="66" />
          </g>

          {/* Animated diagonal crystal sheen */}
          {animated && (
            <rect
              x="-30"
              y="0"
              width="28"
              height="120"
              fill={`url(#${sheenId})`}
              transform="skewX(-20)"
              className="animate-logo-sheen"
            />
          )}
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display ${wordSize} tracking-tight whitespace-nowrap`}
          style={{ color: palette.text }}
          aria-label="LyfexDigital"
        >
          <strong className="font-extrabold">
            {'Lyfex'.split('').map((ch, i) => (
              <span
                key={`l-${i}`}
                aria-hidden="true"
                className={animated ? 'animate-letter-zoom' : ''}
                style={animated ? { animationDelay: `${i * 0.12}s` } : undefined}
              >
                {ch}
              </span>
            ))}
          </strong>
          <span className="font-normal opacity-90">
            {'Digital'.split('').map((ch, i) => (
              <span
                key={`d-${i}`}
                aria-hidden="true"
                className={animated ? 'animate-letter-zoom' : ''}
                style={animated ? { animationDelay: `${(i + 5) * 0.12}s` } : undefined}
              >
                {ch}
              </span>
            ))}
          </span>
        </span>
        {showDomain && (
          <span className="mt-0.5 font-mono text-[10px] sm:text-[11px] font-medium tracking-tight text-[#52525B] whitespace-nowrap">
            store.lyfexdigital.com
          </span>
        )}
      </span>
    </span>
  );
}
