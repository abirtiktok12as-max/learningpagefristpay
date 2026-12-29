import React, { useState } from 'react';

export const FIRST_PAY_LOGO_URL = `${import.meta.env.BASE_URL}assets/aistudio/20261227_014953-100kb_a47334cf.jpeg`;

interface FirstPayLogoImageProps {
  /** 'full' displays the complete logo (F mark + First Pay text); 'mark' crops tightly to the F emblem */
  variant?: 'full' | 'mark';
  className?: string;
  alt?: string;
  idPrefix?: string;
}

/**
 * Renders the user-provided First Pay logo cleanly on white rounded surfaces.
 * Automatically falls back to the vector mark if the image ever fails to load.
 */
export const FirstPayLogoImage: React.FC<FirstPayLogoImageProps> = ({
  variant = 'full',
  className = '',
  alt = 'First Pay logo',
  idPrefix = 'fp-fb',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <FirstPayLogoMark className={className || 'h-full w-full'} idPrefix={idPrefix} />;
  }

  if (variant === 'mark') {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-white ${className}`}>
        <img
          src={FIRST_PAY_LOGO_URL}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          draggable={false}
          className="pointer-events-none absolute max-w-none select-none object-contain"
          style={{
            width: '170%',
            height: '170%',
            left: '-39%',
            top: '-20%',
            clipPath: 'inset(0 0 36% 0)',
          }}
        />
      </div>
    );
  }

  return (
    <img
      src={FIRST_PAY_LOGO_URL}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      draggable={false}
      className={`h-full w-full select-none object-contain ${className}`}
    />
  );
};

/**
 * Glossy stylized dual-wing emerald "F" logo mark faithfully matching
 * the First Pay screenshots (used as fallback if logo image fails).
 */
export const FirstPayLogoMark: React.FC<{ className?: string; idPrefix?: string }> = ({
  className = 'w-full h-full',
  idPrefix = 'fp',
}) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`${idPrefix}-top-main`} x1="28" y1="88" x2="150" y2="30" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#80f205" />
        <stop offset="28%" stopColor="#2ed118" />
        <stop offset="68%" stopColor="#048c32" />
        <stop offset="100%" stopColor="#003f22" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-top-sheen`} x1="34" y1="68" x2="122" y2="26" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#c4ff4d" stopOpacity="0.88" />
        <stop offset="50%" stopColor="#5bf21f" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#047a2d" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-mid-main`} x1="48" y1="152" x2="136" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#013e22" />
        <stop offset="32%" stopColor="#027333" />
        <stop offset="64%" stopColor="#12cf2c" />
        <stop offset="100%" stopColor="#007d2f" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-mid-glow`} x1="60" y1="138" x2="112" y2="76" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#025229" stopOpacity="0" />
        <stop offset="50%" stopColor="#72f82e" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#17b538" stopOpacity="0.1" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-swoosh-1`} x1="88" y1="176" x2="176" y2="114" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#65ea28" stopOpacity="0.2" />
        <stop offset="52%" stopColor="#32d42b" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#058c34" stopOpacity="0.96" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-swoosh-2`} x1="94" y1="178" x2="178" y2="134" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#d9ffb0" stopOpacity="0.7" />
        <stop offset="65%" stopColor="#71ee3c" stopOpacity="0.82" />
        <stop offset="100%" stopColor="#0aa33d" stopOpacity="0.85" />
      </linearGradient>
    </defs>

    {/* Subtle curved corner accent swooshes inside the rounded icon tile */}
    <path
      d="M72 180C114 176 146 154 172 114L180 128V162C180 172 172 180 162 180H72Z"
      fill={`url(#${idPrefix}-swoosh-1)`}
      opacity="0.78"
    />
    <path
      d="M90 180C128 176 156 160 180 132V180H90Z"
      fill={`url(#${idPrefix}-swoosh-2)`}
      opacity="0.58"
    />

    {/* Upper sweeping leaf/wing of the stylized F */}
    <path
      d="M27 110C30 82 40 52 63 36C79 25 104 23 130 22C140 22 149 20 155 18C152 38 143 52 128 60C110 70 86 68 68 78C50 88 37 101 27 110Z"
      fill={`url(#${idPrefix}-top-main)`}
    />
    <path
      d="M36 96C42 74 52 52 72 41C88 32 110 31 134 29C120 40 100 44 82 51C62 59 47 75 36 96Z"
      fill={`url(#${idPrefix}-top-sheen)`}
    />

    {/* Lower curved wing forming the middle bar & stem of the F */}
    <path
      d="M46 156C54 128 64 98 83 83C98 71 118 70 136 69C135 88 128 103 114 111C103 117 92 118 84 126C77 134 73 145 70 155C62 158 52 158 46 156Z"
      fill={`url(#${idPrefix}-mid-main)`}
    />
    <path
      d="M55 144C62 122 72 100 88 89C100 81 114 79 126 78C118 90 108 98 94 105C80 112 68 124 55 144Z"
      fill={`url(#${idPrefix}-mid-glow)`}
    />
  </svg>
);

/**
 * Curved lime-to-green brush underline directly beneath "real income daily".
 */
export const HeadlineUnderline: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="fp-underline-grad" x1="0" y1="12" x2="255" y2="6" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#35e30d" />
        <stop offset="55%" stopColor="#14b925" />
        <stop offset="100%" stopColor="#5ce61f" stopOpacity="0.2" />
      </linearGradient>
    </defs>
    <path
      d="M3 13.5C68 4.2 154 1.8 256 6.5C186 6.8 92 10.6 3 16.2L3 13.5Z"
      fill="url(#fp-underline-grad)"
    />
  </svg>
);

/**
 * Crisp white Android robot mark used inside the green Download App banner.
 */
export const AndroidIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    {/* Antennae */}
    <path d="M17.5 11.5L14.2 6.8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M30.5 11.5L33.8 6.8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    {/* Head dome */}
    <path
      d="M14 19.2C14 13.5 18.5 9.5 24 9.5C29.5 9.5 34 13.5 34 19.2V19.6H14V19.2Z"
      fill="currentColor"
    />
    {/* Eyes */}
    <circle cx="19.6" cy="15.2" r="1.4" fill="#068f2c" />
    <circle cx="28.4" cy="15.2" r="1.4" fill="#068f2c" />
    {/* Body torso */}
    <path d="M14 21.8H34V33.6C34 35.1 32.8 36.3 31.3 36.3H16.7C15.2 36.3 14 35.1 14 33.6V21.8Z" fill="currentColor" />
    {/* Arms */}
    <rect x="7.8" y="21.8" width="4.4" height="12.2" rx="2.2" fill="currentColor" />
    <rect x="35.8" y="21.8" width="4.4" height="12.2" rx="2.2" fill="currentColor" />
    {/* Legs */}
    <rect x="17.8" y="36" width="4.4" height="7.4" rx="2.2" fill="currentColor" />
    <rect x="25.8" y="36" width="4.4" height="7.4" rx="2.2" fill="currentColor" />
  </svg>
);

/**
 * Floating blue support button robot head icon with waveform visor.
 */
export const SupportBotIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    {/* Antenna */}
    <path d="M20 7V11" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="20" cy="6" r="2" fill="currentColor" />
    {/* Side ears */}
    <rect x="4.5" y="18.5" width="3.5" height="7.5" rx="1.75" fill="currentColor" />
    <rect x="32" y="18.5" width="3.5" height="7.5" rx="1.75" fill="currentColor" />
    {/* Rounded head */}
    <rect x="8.5" y="11" width="23" height="20" rx="8.5" fill="currentColor" />
    {/* Visor */}
    <rect x="12" y="17.2" width="16" height="8" rx="4" fill="#135fcb" />
    {/* Pulse waveform inside visor */}
    <path
      d="M14.5 21.4H16.8L18.4 18.8L20.4 23.6L22.2 19.6L23.6 21.4H25.5"
      stroke="white"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Dramatic sweeping green, emerald, sky-blue, and deep navy wave ribbons
 * framing the header and hero centerpiece icon, matching image 1.
 */
export const HeroWavesBg: React.FC = () => (
  <svg
    viewBox="0 0 480 560"
    preserveAspectRatio="xMidYMin slice"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="fp-wave-drift pointer-events-none absolute inset-x-0 top-0 h-[560px] w-full select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="hw-sky-base" x1="240" y1="0" x2="240" y2="560" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#eff9ff" />
        <stop offset="55%" stopColor="#f3fcf7" />
        <stop offset="100%" stopColor="#f6fcff" />
      </linearGradient>
      <linearGradient id="hw-top-blue" x1="120" y1="-10" x2="430" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1290f5" />
        <stop offset="60%" stopColor="#0a66c9" />
        <stop offset="100%" stopColor="#42b6ff" stopOpacity="0.2" />
      </linearGradient>
      <linearGradient id="hw-top-green" x1="210" y1="-10" x2="480" y2="170" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#72eb1d" />
        <stop offset="48%" stopColor="#15b92a" />
        <stop offset="100%" stopColor="#067a44" />
      </linearGradient>
      <linearGradient id="hw-right-sky" x1="480" y1="90" x2="250" y2="410" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0082f3" />
        <stop offset="55%" stopColor="#27a9ff" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#d9f2ff" stopOpacity="0.1" />
      </linearGradient>
      <linearGradient id="hw-right-navy" x1="490" y1="250" x2="280" y2="480" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#012169" />
        <stop offset="55%" stopColor="#0547a6" />
        <stop offset="100%" stopColor="#0b7ee6" />
      </linearGradient>
      <linearGradient id="hw-left-blue" x1="-10" y1="280" x2="220" y2="480" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0064d2" />
        <stop offset="65%" stopColor="#0292f2" />
        <stop offset="100%" stopColor="#35c2ff" stopOpacity="0.65" />
      </linearGradient>
      <linearGradient id="hw-green-main" x1="0" y1="360" x2="480" y2="390" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#6be814" />
        <stop offset="28%" stopColor="#0cb82e" />
        <stop offset="55%" stopColor="#5ee828" />
        <stop offset="82%" stopColor="#0fa832" />
        <stop offset="100%" stopColor="#006d2e" />
      </linearGradient>
      <linearGradient id="hw-green-soft" x1="120" y1="230" x2="360" y2="440" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#93f74d" stopOpacity="0.58" />
        <stop offset="55%" stopColor="#1cc43d" stopOpacity="0.64" />
        <stop offset="100%" stopColor="#007335" stopOpacity="0.4" />
      </linearGradient>
      <radialGradient id="hw-center-glow" cx="50%" cy="56%" r="36%">
        <stop offset="0%" stopColor="#55f278" stopOpacity="0.34" />
        <stop offset="55%" stopColor="#8ef0d0" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
      </radialGradient>
    </defs>

    <rect width="480" height="560" fill="url(#hw-sky-base)" />

    {/* Top-left & top-right sweeping diagonal header waves */}
    <path
      d="M-10 0H210C165 44 102 74 -10 88V0Z"
      fill="url(#hw-top-blue)"
      opacity="0.82"
    />
    <path
      d="M170 0H490V178C430 144 378 88 292 42C246 18 208 8 170 0Z"
      fill="url(#hw-top-green)"
      opacity="0.9"
    />
    <path
      d="M270 0H490V132C440 100 374 44 270 0Z"
      fill="#8af236"
      opacity="0.45"
    />
    <path
      d="M140 0C164 28 192 50 232 64C198 40 176 22 158 0H140Z"
      fill="#59c2ff"
      opacity="0.55"
    />

    {/* Right-side soaring blue silk ribbon */}
    <path
      d="M490 68C420 112 370 176 348 278C334 342 368 412 490 434V68Z"
      fill="url(#hw-right-sky)"
    />
    <path
      d="M490 128C432 162 390 220 374 294C362 350 400 398 490 416V128Z"
      fill="#e8f7ff"
      opacity="0.62"
    />
    <path
      d="M490 196C422 218 368 272 344 340C378 352 430 372 490 418V196Z"
      fill="url(#hw-right-navy)"
    />

    {/* Left-side glowing cyan/blue swirl fanning out behind icon */}
    <path
      d="M-10 218C74 246 138 298 186 382C116 404 46 408 -10 388V218Z"
      fill="url(#hw-left-blue)"
      opacity="0.88"
    />
    <path
      d="M-10 258C64 282 118 320 158 378C104 388 46 384 -10 356V258Z"
      fill="#8fd8ff"
      opacity="0.32"
    />

    {/* Soft mint aura right behind the white square hero icon */}
    <ellipse cx="240" cy="316" rx="190" ry="155" fill="url(#hw-center-glow)" />

    {/* Inner green curved leaf halo behind the hero icon */}
    <path
      d="M196 250C258 214 334 232 348 308C362 380 302 426 226 420C156 414 142 356 168 306C180 282 184 260 196 250Z"
      fill="url(#hw-green-soft)"
    />

    {/* Foreground sweeping vibrant emerald & lime waves crossing under the icon */}
    <path
      d="M-10 342C66 306 132 344 196 386C258 426 322 404 382 364C424 336 462 348 490 368V476C438 456 382 432 318 428C226 422 146 446 74 470C36 482 10 478 -10 468V342Z"
      fill="url(#hw-green-main)"
    />
    <path
      d="M-10 358C62 326 124 358 186 396C236 426 292 422 352 390C406 360 452 368 490 392V430C444 402 400 392 346 416C284 444 218 446 154 410C96 378 44 364 -10 386V358Z"
      fill="#8df243"
      opacity="0.46"
    />
    {/* Bottom crisp navy/blue wave tuck under the green ribbon */}
    <path
      d="M-10 412C54 412 110 440 166 472H-10V412Z"
      fill="#004db3"
      opacity="0.9"
    />
    <path
      d="M326 448C388 416 442 420 490 446V488H288C302 472 314 458 326 448Z"
      fill="#013880"
      opacity="0.92"
    />

    {/* Smooth white/ice fade into the card canvas below */}
    <path
      d="M-10 452C82 418 168 468 244 470C328 472 406 436 490 466V560H-10V452Z"
      fill="#f3fafd"
    />
  </svg>
);

/**
 * Translucent cyan/emerald silk ribbons weaving softly down the lower sections
 * (matching Screenshot 2 behind Why Choose Us, Team Commission, Recharge Rebate, and footer).
 */
export const LowerWavesBg: React.FC = () => (
  <svg
    viewBox="0 0 480 960"
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="pointer-events-none absolute inset-0 h-full w-full select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="lw-green-right" x1="480" y1="80" x2="220" y2="360" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#09c440" stopOpacity="0.65" />
        <stop offset="55%" stopColor="#32d68b" stopOpacity="0.28" />
        <stop offset="100%" stopColor="#eefaf7" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="lw-cyan-mid" x1="460" y1="300" x2="10" y2="620" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2ad6d0" stopOpacity="0.44" />
        <stop offset="52%" stopColor="#45b7ff" stopOpacity="0.24" />
        <stop offset="100%" stopColor="#c7f6ee" stopOpacity="0.1" />
      </linearGradient>
      <linearGradient id="lw-mint-bottom" x1="0" y1="740" x2="480" y2="960" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#a0f2e6" stopOpacity="0.24" />
        <stop offset="50%" stopColor="#59e58e" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#45b8ff" stopOpacity="0.42" />
      </linearGradient>
    </defs>

    {/* Upper-right soft emerald flourish */}
    <path
      d="M490 0C424 44 374 114 342 206C384 186 438 188 490 218V0Z"
      fill="url(#lw-green-right)"
    />
    {/* Diagonal cyan/aqua sweep behind Team commission & Recharge rebate */}
    <path
      d="M490 250C380 282 288 358 176 426C86 480 26 510 -10 520V600C86 588 186 530 296 446C368 392 436 350 490 338V250Z"
      fill="url(#lw-cyan-mid)"
    />
    <path
      d="M-10 470C74 448 164 468 256 518C346 566 424 574 490 554V648C414 662 326 638 230 590C138 544 60 536 -10 558V470Z"
      fill="#8cece0"
      opacity="0.22"
    />
    {/* Soft bottom aqua/green ribbons hugging the final CTA banner */}
    <path
      d="M-10 818C90 792 192 848 292 868C374 884 434 862 490 832V960H-10V818Z"
      fill="url(#lw-mint-bottom)"
    />
    <path
      d="M-10 890C112 858 242 938 368 914C422 904 462 886 490 870V960H-10V890Z"
      fill="#38b6ff"
      opacity="0.22"
    />
  </svg>
);
