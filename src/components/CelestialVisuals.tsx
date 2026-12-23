import { useId } from 'react';
import { toBengaliDigits } from '../utils/panjika';

interface SunOrbProps {
  size?: number;
  className?: string;
}

/** Animated glowing Bengali Surya (সূর্য) icon with rotating rays */
export function SunOrb({ size = 44, className = '' }: SunOrbProps) {
  const uid = useId();
  const coreId = `sunCore-${uid}`;
  const haloId = `sunHalo-${uid}`;
  const rays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={coreId} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fff7cc" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </radialGradient>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="28" fill={`url(#${haloId})`} className="animate-sun-pulse" />
      <g className="animate-spin-slow">
        {rays.map((deg) => (
          <line
            key={deg}
            x1="32"
            y1="8"
            x2="32"
            y2="14"
            stroke="#fbbf24"
            strokeWidth="2.8"
            strokeLinecap="round"
            transform={`rotate(${deg} 32 32)`}
          />
        ))}
      </g>
      <circle cx="32" cy="32" r="14" fill={`url(#${coreId})`} />
    </svg>
  );
}

/** Compact animated dual Sun–Moon emblem for the top header bar */
export function HeaderCelestialEmblem({ size = 30 }: { size?: number }) {
  const uid = useId();
  const sunId = `hdrSun-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className="shrink-0"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={sunId} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="65%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#ea580c" />
        </radialGradient>
      </defs>
      {/* Delicate orbital ring */}
      <circle
        cx="20"
        cy="20"
        r="16.5"
        fill="none"
        stroke="rgba(253,230,138,0.45)"
        strokeWidth="1"
        strokeDasharray="2.5 3"
        className="animate-orbit-slow"
      />
      {/* Central warm Sun */}
      <circle cx="19" cy="20" r="8.5" fill="rgba(251,191,36,0.28)" className="animate-sun-pulse" />
      <circle cx="19" cy="20" r="6.5" fill={`url(#${sunId})`} />
      {/* Orbiting crescent Moon */}
      <g className="animate-orbit-reverse">
        <path
          d="M 33.5 14.5 A 4.2 4.2 0 1 0 33.5 22.1 A 3.4 3.4 0 1 1 33.5 14.5 Z"
          fill="#fef9c3"
        />
      </g>
    </svg>
  );
}

/** Animated Sunrise SVG (সূর্যোদয়): rising golden sun above shimmering horizon */
export function SunriseSvg({ size = 34, className = '' }: { size?: number; className?: string }) {
  const uid = useId();
  const clipId = `srClip-${uid}`;
  const gradId = `srGrad-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="40" height="27" />
        </clipPath>
        <radialGradient id={gradId} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#ea580c" />
        </radialGradient>
      </defs>
      {/* Dawn halo */}
      <path
        d="M 7 27 A 13 13 0 0 1 33 27"
        fill="none"
        stroke="#fbbf24"
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeDasharray="2 3"
        className="animate-sun-pulse"
      />
      {/* Rising sun clipped above horizon */}
      <g clipPath={`url(#${clipId})`}>
        <g className="animate-sunrise-rise">
          <circle cx="20" cy="25" r="8" fill={`url(#${gradId})`} />
          <g className="animate-spin-slow" style={{ transformOrigin: '20px 25px' }}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="20"
                y1="11"
                x2="20"
                y2="14.2"
                stroke="#d97706"
                strokeWidth="1.8"
                strokeLinecap="round"
                transform={`rotate(${deg} 20 25)`}
              />
            ))}
          </g>
        </g>
      </g>
      {/* Horizon & golden water shimmer */}
      <line x1="4" y1="27" x2="36" y2="27" stroke="#b45309" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="12" y1="31" x2="28" y2="31" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" className="animate-sun-pulse" />
      <line x1="16" y1="34.5" x2="24" y2="34.5" stroke="#fbbf24" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

/** Animated Sunset SVG (সূর্যাস্ত): setting crimson-amber sun dipping behind twilight horizon */
export function SunsetSvg({ size = 34, className = '' }: { size?: number; className?: string }) {
  const uid = useId();
  const clipId = `ssClip-${uid}`;
  const gradId = `ssGrad-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="40" height="27" />
        </clipPath>
        <radialGradient id={gradId} cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fed7aa" />
          <stop offset="50%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#b91c1c" />
        </radialGradient>
      </defs>
      {/* Tiny dusk star emerging */}
      <circle cx="31" cy="10" r="1.2" fill="#6366f1" className="animate-star-twinkle" />
      <circle cx="10" cy="12" r="0.9" fill="#4f46e5" className="animate-star-twinkle-delay" />
      {/* Setting sun clipped above horizon */}
      <g clipPath={`url(#${clipId})`}>
        <g className="animate-sunset-set">
          <circle cx="20" cy="24" r="8" fill={`url(#${gradId})`} />
        </g>
      </g>
      {/* Twilight horizon & reflection */}
      <line x1="4" y1="27" x2="36" y2="27" stroke="#4338ca" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="11" y1="31" x2="29" y2="31" stroke="#ea580c" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      <line x1="16" y1="34.5" x2="24" y2="34.5" stroke="#b91c1c" strokeWidth="1.3" strokeLinecap="round" className="animate-sun-pulse" />
    </svg>
  );
}

interface MoonOrbProps {
  /** 0 = New Moon, 0.5 = Full Moon, 1 = New Moon */
  phaseRatio: number;
  size?: number;
  withOrbit?: boolean;
  className?: string;
}

/** Animated Moon (চাঁদ) displaying realistic illuminated phase with optional orbiting star ring */
export function MoonOrb({
  phaseRatio,
  size = 44,
  withOrbit = false,
  className = '',
}: MoonOrbProps) {
  const uid = useId();
  const p = ((phaseRatio % 1) + 1) % 1;
  const r = 15.5;
  const cx = 32;
  const cy = 32;

  let litPath = '';
  const isWaxing = p <= 0.5;
  const phaseCos = Math.cos(p * 2 * Math.PI);
  const rx = Math.abs(phaseCos) * r;

  if (p < 0.03 || p > 0.97) {
    litPath = '';
  } else if (Math.abs(p - 0.5) < 0.03) {
    litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;
  } else if (isWaxing) {
    const sweepInner = phaseCos > 0 ? 0 : 1;
    litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx} ${r} 0 0 ${sweepInner} ${cx} ${cy - r} Z`;
  } else {
    const sweepInner = phaseCos > 0 ? 1 : 0;
    litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx} ${cy + r} A ${rx} ${r} 0 0 ${sweepInner} ${cx} ${cy - r} Z`;
  }

  const gradId = `moonLit-${uid}`;
  const haloId = `moonHalo-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={`animate-moon-float ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="38%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#fffef5" />
          <stop offset="65%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#d6c58b" />
        </radialGradient>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={cx} cy={cy} r="27" fill={`url(#${haloId})`} className="animate-sun-pulse" />

      {withOrbit && (
        <g className="animate-orbit-slow">
          <circle
            cx={cx}
            cy={cy}
            r="24.5"
            fill="none"
            stroke="rgba(254,243,199,0.38)"
            strokeWidth="0.9"
            strokeDasharray="2 4"
          />
          <circle cx="32" cy="7.5" r="2" fill="#fef08a" />
          <circle cx="56.5" cy="32" r="1.4" fill="#e0e7ff" opacity="0.85" />
        </g>
      )}

      {/* Dark disc */}
      <circle cx={cx} cy={cy} r={r} fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
      {/* Lit phase */}
      {litPath && <path d={litPath} fill={`url(#${gradId})`} />}
      {/* Subtle lunar craters */}
      {p > 0.15 && p < 0.85 && (
        <g opacity="0.18" fill="#78716c">
          <circle cx="27" cy="27" r="2.1" />
          <circle cx="37" cy="36" r="2.6" />
          <circle cx="31" cy="39" r="1.5" />
        </g>
      )}

      {/* Twinkling accent stars */}
      <circle cx="10" cy="14" r="1.4" fill="#fef3c7" className="animate-star-twinkle" />
      <circle cx="54" cy="15" r="1.1" fill="#e0f2fe" className="animate-star-twinkle-delay" />
    </svg>
  );
}

export type YogaKind = 'brahma' | 'abhijit' | 'amrit' | 'mahendra' | 'rahu';

/** Purpose-built smooth animated SVG indicator for each Panjika yoga / muhurta window */
export function YogaIndicatorSvg({ kind, size = 20 }: { kind: YogaKind; size?: number }) {
  if (kind === 'brahma') {
    // Serene breathing dawn starburst (ব্রাহ্ম মুহূর্ত)
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="#10b981" fillOpacity="0.18" className="animate-ripple-out" />
        <g className="animate-lotus-bloom">
          <path
            d="M12 3L14.2 9.8L21 12L14.2 14.2L12 21L9.8 14.2L3 12L9.8 9.8Z"
            fill="#047857"
            fillOpacity="0.88"
          />
          <circle cx="12" cy="12" r="2.2" fill="#d1fae5" />
        </g>
      </svg>
    );
  }

  if (kind === 'abhijit') {
    // Rotating golden zenith sun dial (অভিজিৎ মুহূর্ত)
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0" aria-hidden="true">
        <g className="animate-spin-slow">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line
              key={deg}
              x1="12"
              y1="2.8"
              x2="12"
              y2="5.5"
              stroke="#059669"
              strokeWidth="1.8"
              strokeLinecap="round"
              transform={`rotate(${deg} 12 12)`}
            />
          ))}
        </g>
        <circle cx="12" cy="12" r="4.6" fill="#047857" />
        <circle cx="12" cy="12" r="2" fill="#fef08a" className="animate-sun-pulse" />
      </svg>
    );
  }

  if (kind === 'amrit') {
    // Radiant golden nectar ripple (অমৃতযোগ)
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="7" fill="none" stroke="#f59e0b" strokeWidth="1.6" className="animate-ripple-out" />
        <circle cx="12" cy="12" r="5" fill="#d97706" className="animate-sun-pulse" />
        <circle cx="12" cy="12" r="2.1" fill="#fffbeb" />
      </svg>
    );
  }

  if (kind === 'mahendra') {
    // Orbiting royal indigo star crest (মাহেন্দ্রযোগ)
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0" aria-hidden="true">
        <g className="animate-orbit-slow">
          <circle
            cx="12"
            cy="12"
            r="8.5"
            fill="none"
            stroke="#1d4ed8"
            strokeWidth="1.2"
            strokeDasharray="2.5 3"
          />
          <circle cx="12" cy="3.5" r="1.8" fill="#2563eb" />
        </g>
        <circle cx="12" cy="12" r="3.8" fill="#1e3a8a" />
        <circle cx="12" cy="12" r="1.4" fill="#dbeafe" />
      </svg>
    );
  }

  // Rahu Kal subtle eclipse pulse (রাহু কাল)
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="shrink-0" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="8.2"
        fill="none"
        stroke="#b91c1c"
        strokeWidth="1.5"
        strokeOpacity="0.6"
        className="animate-eclipse-pulse"
      />
      <circle cx="12" cy="12" r="5" fill="#b91c1c" />
      <circle cx="13.8" cy="10.8" r="3.8" fill="#fffdf9" opacity="0.9" />
    </svg>
  );
}

interface SkyArcBannerProps {
  now: Date;
  sunriseMin: number;
  sunsetMin: number;
  sunriseText: string;
  sunsetText: string;
  moonPhaseRatio: number;
  tithiName: string;
  paksha: string;
}

/**
 * Interactive Day/Night sky banner showing both Sun (সূর্য) and Moon (চাঁদ)
 * with live solar arc progression for Kolkata local time.
 */
export function SkyArcBanner({
  now,
  sunriseMin,
  sunsetMin,
  sunriseText,
  sunsetText,
  moonPhaseRatio,
  tithiName,
  paksha,
}: SkyArcBannerProps) {
  const currentMin = now.getHours() * 60 + now.getMinutes();
  const isDaytime = currentMin >= sunriseMin && currentMin <= sunsetMin;
  const daySpan = Math.max(1, sunsetMin - sunriseMin);
  const progress = Math.max(0, Math.min(1, (currentMin - sunriseMin) / daySpan));
  const illuminationPct = Math.round(((1 - Math.cos(moonPhaseRatio * 2 * Math.PI)) / 2) * 100);

  const arcX = 28 + 204 * (isDaytime ? progress : 0.82);
  const angle = Math.PI * (1 - (isDaytime ? progress : 0.5));
  const arcY = 82 - Math.sin(angle) * 58;

  return (
    <div
      className={`relative overflow-hidden border rounded-xl p-4 text-white transition-colors duration-500 ${
        isDaytime
          ? 'border-amber-300/40 bg-gradient-to-br from-[#0c4a6e] via-[#1d4ed8] to-[#c2410c]'
          : 'border-indigo-400/30 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81]'
      }`}
    >
      {/* Twinkling stars & drifting clouds */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 280 140"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <circle cx="38" cy="24" r="1.5" fill="#fef3c7" className="animate-star-twinkle" />
        <circle cx="96" cy="18" r="1.1" fill="#e0f2fe" className="animate-star-twinkle-delay" />
        <circle cx="176" cy="22" r="1.4" fill="#fef08a" className="animate-star-twinkle" />
        <circle cx="242" cy="28" r="1.2" fill="#ffffff" className="animate-star-twinkle-delay" />
        {!isDaytime && (
          <>
            <circle cx="66" cy="48" r="1.3" fill="#e0e7ff" className="animate-star-twinkle-delay" />
            <circle cx="145" cy="42" r="1.6" fill="#fef9c3" className="animate-star-twinkle" />
            <circle cx="212" cy="52" r="1.1" fill="#c7d2fe" className="animate-star-twinkle" />
          </>
        )}
        <g className="animate-cloud-drift" opacity={isDaytime ? '0.28' : '0.14'}>
          <path d="M28 96 Q38 86 52 91 Q62 82 76 89 Q88 90 90 96 Z" fill="#ffffff" />
          <path d="M192 84 Q202 76 214 80 Q224 72 238 79 Q248 80 250 84 Z" fill="#fef3c7" />
        </g>
      </svg>

      {/* Top row: Live Sun + Moon pairing */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <SunOrb size={38} />
          <div className="leading-tight">
            <p className="text-[11px] text-amber-100/90">সূর্য</p>
            <p className="text-xs font-bold tabular-nums">
              {isDaytime ? 'আকাশে উদিত' : 'অস্তাচলে'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-right">
          <div className="leading-tight">
            <p className="text-[11px] text-indigo-100/90">চাঁদ · {paksha}</p>
            <p className="text-xs font-bold tabular-nums">
              {tithiName} · {toBengaliDigits(illuminationPct)}%
            </p>
          </div>
          <MoonOrb phaseRatio={moonPhaseRatio} size={40} withOrbit />
        </div>
      </div>

      {/* Solar Arc */}
      <div className="relative z-10 mt-2">
        <svg viewBox="0 0 260 92" className="w-full h-20" aria-hidden="true">
          <line x1="20" y1="82" x2="240" y2="82" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <path
            d="M 28 82 A 102 58 0 0 1 232 82"
            fill="none"
            stroke="rgba(255,255,255,0.38)"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
          {isDaytime ? (
            <g transform={`translate(${arcX}, ${arcY})`}>
              <circle r="11" fill="rgba(251,191,36,0.35)" className="animate-sun-pulse" />
              <circle r="6" fill="#fde047" stroke="#fff7ed" strokeWidth="1.5" />
            </g>
          ) : (
            <g transform="translate(130, 30)" className="animate-moon-float">
              <circle r="11" fill="rgba(224,231,255,0.24)" />
              <circle r="6" fill="#fef3c7" stroke="#e0e7ff" strokeWidth="1.2" />
            </g>
          )}
          <circle cx="28" cy="82" r="3.2" fill="#fbbf24" />
          <circle cx="232" cy="82" r="3.2" fill="#fb7185" />
        </svg>

        <div className="flex items-center justify-between text-[11px] font-semibold text-white/95 tabular-nums -mt-1">
          <span>সূর্যোদয় {sunriseText}</span>
          <span>সূর্যাস্ত {sunsetText}</span>
        </div>
      </div>
    </div>
  );
}
