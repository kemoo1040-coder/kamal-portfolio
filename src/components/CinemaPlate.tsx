import React, { useState } from 'react';
import { PlateTheme } from '../data/portfolio';

interface CinemaPlateProps {
  theme: PlateTheme;
  label?: string;
  timecode?: string;
  aspect?: '9:16' | '4:5' | '16:9' | '3:4' | 'wide-banner';
  imageSrc?: string;
  imagePosition?: 'top' | 'center' | 'bottom';
  overlayPosition?: 'top' | 'bottom';
  alt?: string;
  compact?: boolean;
  hideOverlay?: boolean;
  className?: string;
}

const THEME_CONFIG: Record<
  PlateTheme,
  {
    bg: string;
    accentColor: string;
    eyebrow: string;
    headline: string;
    subline: string;
    isArabicHeadline?: boolean;
  }
> = {
  hero: {
    bg: 'radial-gradient(circle at 72% 18%, rgba(224, 170, 69, 0.24), transparent 46%), radial-gradient(circle at 22% 82%, rgba(255, 255, 255, 0.08), transparent 42%), linear-gradient(160deg, #1b1b20 0%, #101014 54%, #09090b 100%)',
    accentColor: '#e0aa45',
    eyebrow: 'Director · Editor · Mobile DP',
    headline: 'Kamal\nMohamed',
    subline: 'Cairo · @kamalpov_',
  },
  'binv-1': {
    bg: 'radial-gradient(circle at 80% 20%, rgba(212, 160, 68, 0.32), transparent 48%), linear-gradient(180deg, #272219 0%, #171512 58%, #0e0d0b 100%)',
    accentColor: '#e0aa45',
    eyebrow: 'Reel 01',
    headline: 'Exterior\nReveal',
    subline: '6th of October',
  },
  'binv-2': {
    bg: 'radial-gradient(circle at 25% 24%, rgba(244, 240, 232, 0.16), transparent 45%), linear-gradient(165deg, #242428 0%, #161619 55%, #0c0c0f 100%)',
    accentColor: '#e6c07b',
    eyebrow: 'Reel 02',
    headline: 'Presenter\nHook',
    subline: 'Script & Shoot',
  },
  'binv-3': {
    bg: 'radial-gradient(circle at 60% 15%, rgba(196, 138, 42, 0.34), transparent 50%), linear-gradient(180deg, #1d1b18 0%, #111114 62%, #0a0a0c 100%)',
    accentColor: '#e0aa45',
    eyebrow: 'Reel 03',
    headline: 'AI Visual\nSequence',
    subline: 'Hybrid Concept',
  },
  vizmu: {
    bg: 'radial-gradient(circle at 75% 15%, rgba(235, 233, 226, 0.2), transparent 52%), linear-gradient(155deg, #2c2d31 0%, #1a1b1e 50%, #101012 100%)',
    accentColor: '#d9d4c7',
    eyebrow: 'Riyadh · KSA',
    headline: 'Spatial\nRhythm',
    subline: 'CGI & Interior Flow',
  },
  'fengany-1': {
    bg: 'radial-gradient(circle at 50% 35%, rgba(168, 115, 24, 0.34), transparent 54%), linear-gradient(180deg, #261b12 0%, #16100b 65%, #0c0907 100%)',
    accentColor: '#dfa854',
    eyebrow: 'Reel 01',
    headline: 'Espresso\nMachine',
    subline: 'Extraction Detail',
  },
  'fengany-2': {
    bg: 'radial-gradient(circle at 28% 22%, rgba(214, 173, 118, 0.28), transparent 48%), linear-gradient(180deg, #2a1e16 0%, #18110c 62%, #0d0a08 100%)',
    accentColor: '#e5be82',
    eyebrow: 'Reel 02',
    headline: 'Iced\nSignature',
    subline: 'Pour & Foley',
  },
  'fengany-3': {
    bg: 'radial-gradient(circle at 70% 25%, rgba(182, 134, 72, 0.26), transparent 50%), linear-gradient(170deg, #231b14 0%, #15110d 62%, #0b0907 100%)',
    accentColor: '#d7a96a',
    eyebrow: 'Reel 03',
    headline: 'Roast &\nPack',
    subline: 'Tabletop Reveal',
  },
  'box-1': {
    bg: 'radial-gradient(circle at 75% 22%, rgba(210, 214, 224, 0.16), transparent 48%), linear-gradient(160deg, #1d2028 0%, #12141a 58%, #0a0b0e 100%)',
    accentColor: '#c4cad6',
    eyebrow: 'Cut 01',
    headline: 'Exhibition\nFloor',
    subline: 'EIEC Coverage',
  },
  'box-2': {
    bg: 'radial-gradient(circle at 30% 18%, rgba(224, 170, 69, 0.22), transparent 48%), linear-gradient(160deg, #22232a 0%, #131419 58%, #0b0c0f 100%)',
    accentColor: '#e0aa45',
    eyebrow: 'Cut 02',
    headline: 'PC Prime\n& Boman',
    subline: 'Booth Interviews',
  },
  'fashion-1': {
    bg: 'radial-gradient(circle at 65% 20%, rgba(232, 224, 213, 0.22), transparent 50%), linear-gradient(175deg, #2b2724 0%, #1a1715 58%, #0e0d0c 100%)',
    accentColor: '#e4d5c3',
    eyebrow: 'Reel 01',
    headline: 'In-Store\nStyling',
    subline: 'Editorial Motion',
  },
  'fashion-2': {
    bg: 'radial-gradient(circle at 30% 25%, rgba(216, 198, 176, 0.22), transparent 48%), linear-gradient(165deg, #282420 0%, #171412 58%, #0d0c0b 100%)',
    accentColor: '#dfd0bc',
    eyebrow: 'Reel 02',
    headline: 'Lifestyle\nStory',
    subline: 'Daylight Grade',
  },
  cinematic: {
    bg: 'radial-gradient(circle at 50% 42%, rgba(224, 170, 69, 0.22), transparent 44%), radial-gradient(circle at 18% 80%, rgba(255, 255, 255, 0.05), transparent 45%), linear-gradient(180deg, #161619 0%, #0d0d10 56%, #060607 100%)',
    accentColor: '#e0aa45',
    eyebrow: 'Personal Film · 16:9 Anamorphic Study',
    headline: 'ماذا بعد',
    subline: 'Lighting · Camera Movement · Arabic Title Composition',
    isArabicHeadline: true,
  },
};

function PlateArtwork({ theme, color }: { theme: PlateTheme; color: string }) {
  if (theme === 'hero') {
    return (
      <svg
        viewBox="0 0 360 480"
        fill="none"
        className="absolute inset-0 h-full w-full opacity-90"
        aria-hidden="true"
      >
        <circle cx="240" cy="135" r="118" stroke={color} strokeOpacity="0.22" strokeWidth="0.9" />
        <circle cx="240" cy="135" r="76" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="0.8" />
        <circle cx="240" cy="135" r="38" stroke={color} strokeOpacity="0.34" strokeWidth="0.8" strokeDasharray="3 4" />
        <path d="M240 12 V258 M118 135 H362" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="0.8" />
        <rect x="28" y="34" width="304" height="412" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="0.8" />
        <path d="M28 318 Q130 278 332 332" stroke={color} strokeOpacity="0.26" strokeWidth="1" />
        <path d="M28 352 Q170 302 332 368" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="0.8" />
        <path d="M28 386 Q200 330 332 402" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="0.8" />
      </svg>
    );
  }

  if (theme === 'binv-1' || theme === 'binv-2' || theme === 'binv-3') {
    return (
      <svg
        viewBox="0 0 270 480"
        fill="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {theme === 'binv-1' && (
          <>
            <rect x="52" y="130" width="68" height="240" stroke={color} strokeOpacity="0.28" strokeWidth="0.9" />
            <rect x="134" y="88" width="84" height="282" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="0.9" />
            <path d="M134 128 H218 M134 168 H218 M134 208 H218 M134 248 H218" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="0.8" />
            <path d="M26 370 H244" stroke={color} strokeOpacity="0.35" strokeWidth="0.9" />
          </>
        )}
        {theme === 'binv-2' && (
          <>
            <circle cx="135" cy="185" r="78" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="0.9" />
            <circle cx="135" cy="185" r="46" stroke={color} strokeOpacity="0.32" strokeWidth="0.9" />
            <path d="M52 292 H218 M76 312 H194" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="0.9" />
            <rect x="34" y="54" width="202" height="372" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="0.8" />
          </>
        )}
        {theme === 'binv-3' && (
          <>
            <path d="M24 310 L135 120 L246 310 Z" stroke={color} strokeOpacity="0.3" strokeWidth="0.9" />
            <path d="M62 310 L135 182 L208 310 Z" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="0.8" />
            <path d="M135 64 V376" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="0.8" strokeDasharray="3 4" />
            <circle cx="135" cy="120" r="5" stroke={color} strokeOpacity="0.55" strokeWidth="1" />
          </>
        )}
      </svg>
    );
  }

  if (theme === 'vizmu') {
    return (
      <svg
        viewBox="0 0 360 480"
        fill="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path d="M40 70 L180 155 L320 70" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="0.9" />
        <path d="M40 410 L180 285 L320 410" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="0.9" />
        <rect x="112" y="138" width="136" height="174" stroke={color} strokeOpacity="0.34" strokeWidth="1" />
        <rect x="148" y="170" width="64" height="110" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="0.8" />
        <path d="M40 70 V410 M320 70 V410" stroke="#ffffff" strokeOpacity="0.09" strokeWidth="0.8" />
        <path d="M180 0 V480" stroke={color} strokeOpacity="0.12" strokeWidth="0.8" strokeDasharray="2 6" />
      </svg>
    );
  }

  if (theme === 'fengany-1' || theme === 'fengany-2' || theme === 'fengany-3') {
    return (
      <svg
        viewBox="0 0 270 480"
        fill="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle cx="135" cy="195" r="88" stroke={color} strokeOpacity="0.24" strokeWidth="0.9" />
        <circle cx="135" cy="195" r="56" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="0.8" />
        {theme === 'fengany-1' && (
          <>
            <path d="M135 90 V220" stroke={color} strokeOpacity="0.45" strokeWidth="1.2" />
            <rect x="86" y="220" width="98" height="72" rx="10" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="0.9" />
          </>
        )}
        {theme === 'fengany-2' && (
          <>
            <path d="M98 150 L110 296 H160 L172 150 Z" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="0.9" />
            <path d="M106 205 Q135 190 164 205" stroke={color} strokeOpacity="0.48" strokeWidth="1" />
          </>
        )}
        {theme === 'fengany-3' && (
          <>
            <rect x="88" y="138" width="94" height="146" stroke={color} strokeOpacity="0.34" strokeWidth="0.9" />
            <path d="M88 186 H182 M88 236 H182" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="0.8" />
          </>
        )}
      </svg>
    );
  }

  if (theme === 'box-1' || theme === 'box-2') {
    return (
      <svg
        viewBox="0 0 320 400"
        fill="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path d="M0 300 L160 155 L320 300" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="0.9" />
        <path d="M0 245 L160 105 L320 245" stroke={color} strokeOpacity="0.24" strokeWidth="0.9" />
        <path d="M64 0 V400 M160 0 V400 M256 0 V400" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="0.8" />
        <rect x="108" y="140" width="104" height="72" stroke={color} strokeOpacity="0.36" strokeWidth="0.9" />
      </svg>
    );
  }

  if (theme === 'fashion-1' || theme === 'fashion-2') {
    return (
      <svg
        viewBox="0 0 270 480"
        fill="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path d="M62 72 Q135 162 208 72" stroke={color} strokeOpacity="0.3" strokeWidth="0.9" />
        <path d="M40 165 Q135 280 230 165" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="0.9" />
        <path d="M52 260 Q135 352 218 260" stroke={color} strokeOpacity="0.22" strokeWidth="0.9" />
        <line x1="135" y1="54" x2="135" y2="390" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="0.8" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 960 400"
      fill="none"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <line x1="0" y1="200" x2="960" y2="200" stroke={color} strokeOpacity="0.2" strokeWidth="0.8" />
      <line x1="480" y1="40" x2="480" y2="360" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="0.8" />
      <ellipse cx="480" cy="200" rx="260" ry="120" stroke={color} strokeOpacity="0.22" strokeWidth="0.9" />
      <ellipse cx="480" cy="200" rx="140" ry="70" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="0.8" />
      <rect x="44" y="34" width="872" height="332" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="0.8" />
    </svg>
  );
}

const ASPECT_CLASS: Record<NonNullable<CinemaPlateProps['aspect']>, string> = {
  '9:16': 'aspect-[9/16]',
  '4:5': 'aspect-[4/5]',
  '16:9': 'aspect-[16/9]',
  '3:4': 'aspect-[3/4]',
  'wide-banner': 'aspect-[777/266]',
};

const POSITION_CLASS: Record<NonNullable<CinemaPlateProps['imagePosition']>, string> = {
  top: 'object-top',
  center: 'object-center',
  bottom: 'object-bottom',
};

export function CinemaPlate({
  theme,
  label,
  timecode,
  aspect = '9:16',
  imageSrc,
  imagePosition = 'center',
  overlayPosition = 'bottom',
  alt,
  compact = false,
  hideOverlay = false,
  className = '',
}: CinemaPlateProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const config = THEME_CONFIG[theme];
  const showImage = Boolean(imageSrc && !imgFailed);

  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-[#0D0D10] select-none ${ASPECT_CLASS[aspect]} ${className}`}
      style={{ background: showImage ? undefined : config.bg }}
    >
      {showImage ? (
        <img
          src={imageSrc}
          alt={alt || label || config.headline}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] ${POSITION_CLASS[imagePosition]}`}
        />
      ) : (
        <>
          <div className="film-grain pointer-events-none absolute inset-0 opacity-35" />
          <PlateArtwork theme={theme} color={config.accentColor} />

          {/* Corner cinema framing ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-white/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-white/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-white/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b border-white/25"
          />

          {/* Top subtle technical line */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-4">
            <span
              className="text-[11px] font-medium tracking-wide text-white/75"
              style={{ color: theme === 'cinematic' ? config.accentColor : undefined }}
            >
              {config.eyebrow}
            </span>
            <span className="font-mono text-[11px] text-white/50 tabular-nums">{aspect}</span>
          </div>

          {/* Center / Lower Editorial Focal Copy */}
          <div
            className={`absolute inset-x-0 ${
              theme === 'cinematic'
                ? 'top-1/2 -translate-y-1/2 text-center px-6'
                : compact
                  ? 'bottom-10 px-3.5'
                  : 'bottom-12 px-5'
            }`}
          >
            {config.isArabicHeadline ? (
              <div
                dir="rtl"
                className="font-arabic text-4xl font-extrabold tracking-normal text-white sm:text-6xl md:text-7xl"
              >
                {config.headline}
              </div>
            ) : (
              <div
                className={`font-display whitespace-pre-line font-semibold tracking-tight text-white leading-[1.02] ${
                  theme === 'hero'
                    ? 'text-4xl sm:text-5xl'
                    : compact
                      ? 'text-lg sm:text-xl'
                      : 'text-2xl sm:text-3xl'
                }`}
              >
                {config.headline}
              </div>
            )}
            <p
              className={`mt-2 text-white/65 ${
                compact ? 'text-[11px] leading-snug' : 'text-xs sm:text-[13px]'
              }`}
            >
              {config.subline}
            </p>
          </div>
        </>
      )}

      {/* Measured contrast scrim overlay */}
      {!hideOverlay && (label || timecode) && (
        <div
          className={`absolute inset-x-0 flex items-center justify-between gap-2 ${
            overlayPosition === 'top'
              ? 'top-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent pb-10'
              : 'bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent pt-10'
          } ${compact ? 'px-3 py-2.5' : 'px-4 py-3'}`}
        >
          <span
            className={`truncate font-medium text-white/95 ${
              compact ? 'text-[10.5px]' : 'text-[11.5px]'
            }`}
          >
            {label}
          </span>
          {timecode && (
            <span
              className={`shrink-0 font-mono text-white/75 tabular-nums ${
                compact ? 'hidden sm:inline text-[10px]' : 'text-[10.5px]'
              }`}
            >
              {timecode}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
