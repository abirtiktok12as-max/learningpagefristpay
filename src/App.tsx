import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Check,
  ChevronRight,
  CircleCheck,
  Clock,
  Link2,
  Shield,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import {
  AndroidIcon,
  FirstPayLogoImage,
  HeadlineUnderline,
  HeroWavesBg,
  LowerWavesBg,
  SupportBotIcon,
} from './components/BrandAssets';
import {
  CommissionCalculatorModal,
  DownloadModal,
  JoinModal,
  SupportModal,
} from './components/Modals';
import { Reveal } from './components/Reveal';
import { SectionRibbon } from './components/SectionRibbon';
import {
  APK_DOWNLOAD_URL,
  CONTENT,
  type CommissionTier,
  type Language,
} from './data/content';

const getTileThemeClasses = (theme: CommissionTier['theme']) => {
  switch (theme) {
    case 'blue':
      return {
        bg: 'bg-gradient-to-br from-[#002299] via-[#0052cf] to-[#007dff]',
        shadow: 'shadow-[0_12px_24px_-10px_rgba(0,72,204,0.5)]',
        blob: 'bg-[#3ba4ff]/28',
      };
    case 'teal':
      return {
        bg: 'bg-gradient-to-br from-[#007c82] via-[#00aca2] to-[#00d8bd]',
        shadow: 'shadow-[0_12px_24px_-10px_rgba(0,165,155,0.48)]',
        blob: 'bg-[#5cffe8]/26',
      };
    case 'green':
      return {
        bg: 'bg-gradient-to-br from-[#008631] via-[#07bd2d] to-[#31e417]',
        shadow: 'shadow-[0_12px_24px_-10px_rgba(12,175,45,0.48)]',
        blob: 'bg-[#8cff59]/30',
      };
  }
};

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<{
    tier: CommissionTier;
    kind: 'team' | 'rebate';
  } | null>(null);
  const [downloadToast, setDownloadToast] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleDirectDownload = () => {
    setDownloadToast(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setDownloadToast(false);
    }, 3200);
  };

  const t = CONTENT[lang];
  const isBn = lang === 'bn';

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'bn' : 'en'));
  };

  return (
    <div
      className={`min-h-screen w-full bg-gradient-to-b from-[#d8f1ff] via-[#eefaf6] to-[#d9f3fa] ${
        isBn ? 'lang-bn' : ''
      }`}
    >
      {/* Responsive full-bleed mobile-first canvas; centered seamlessly on desktop */}
      <div className="relative mx-auto min-h-screen w-full max-w-[460px] overflow-x-clip bg-[#f3fafd] shadow-[0_0_60px_rgba(8,47,96,0.12)] sm:my-0">
        {/* Hero sweeping ribbons & gradients */}
        <HeroWavesBg />

        {/* Top Navigation / Brand Row */}
        <header className="fp-enter relative z-10 flex items-center justify-between gap-2 px-4 pt-5 pb-2">
          <a
            href="#top"
            className="flex min-w-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f7f24]"
          >
            <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center overflow-hidden rounded-[13px] bg-white p-[3px] shadow-[0_6px_18px_-4px_rgba(8,64,40,0.22)] ring-1 ring-white/90 transition-transform duration-200 hover:scale-105">
              <FirstPayLogoImage variant="mark" idPrefix="hdr" />
            </div>
            <div className="min-w-0 leading-tight">
              <div className="flex items-baseline gap-[1px] text-[24px] font-extrabold tracking-[-0.03em] whitespace-nowrap">
                <span className="text-[#093262]">{t.brandFirst}</span>
                <span className="ml-[5px] text-[#11a11c]">{t.brandPay}</span>
              </div>
              <p className="mt-[1px] truncate text-[11.5px] font-medium tracking-[0.01em] text-[#1d395c]">
                {t.tagline}
              </p>
            </div>
          </a>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex h-[38px] items-center justify-center rounded-full border border-white/85 bg-gradient-to-b from-[#178a3d] to-[#1ba042] px-4 text-[13.5px] font-bold text-white shadow-[0_4px_12px_-3px_rgba(12,115,48,0.45)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.97] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t.langToggleLabel}
            </button>
            <button
              type="button"
              onClick={() => setJoinOpen(true)}
              className="inline-flex h-[38px] items-center justify-center rounded-full bg-white px-4 text-[13.5px] font-bold text-[#0c315f] shadow-[0_6px_16px_-4px_rgba(8,47,96,0.22)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.97] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f7f24]"
            >
              {t.joinUs}
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main id="top" className="relative z-10 pb-10">
          {/* Hero Headline & Subtitle */}
          <section className="px-4 pt-5">
            <h1
              className={`fp-enter font-extrabold tracking-[-0.025em] ${
                isBn
                  ? 'text-[33px] leading-[1.18]'
                  : 'text-[35px] leading-[1.1] sm:text-[37px]'
              }`}
              style={{ textWrap: 'balance', animationDelay: '70ms' }}
            >
              <span className="block text-[#082f60]">{t.heroTitleLine1}</span>
              <span className="relative mt-0.5 inline-block text-[#0d7b25]">
                {t.heroTitleLine2}
                <HeadlineUnderline className="fp-underline-draw mt-0.5 block h-[14px] w-[96%]" />
              </span>
            </h1>

            <p
              className={`fp-enter mt-2 max-w-[360px] font-medium text-[#102d4f] ${
                isBn ? 'text-[15.5px] leading-[1.45]' : 'text-[15.5px] leading-[1.36]'
              }`}
              style={{ animationDelay: '140ms' }}
            >
              {t.heroSubtitle}
            </p>

            {/* Centered Hero App Icon Tile with floating ambient glow & gloss sweep */}
            <div
              className="fp-pop-enter mt-5 flex justify-center"
              style={{ animationDelay: '200ms' }}
            >
              <div className="fp-float relative">
                {/* Soft breathing emerald/cyan aura behind the white rounded tile */}
                <div
                  aria-hidden="true"
                  className="fp-glow-breathe pointer-events-none absolute -inset-4 rounded-[48px] bg-gradient-to-tr from-[#3ae65e]/40 via-[#72f59e]/32 to-[#27b6ff]/34 blur-xl"
                />
                <div className="fp-hero-icon-shadow relative flex h-[182px] w-[182px] items-center justify-center overflow-hidden rounded-[38px] bg-white p-[10px]">
                  <FirstPayLogoImage
                    variant="full"
                    alt="First Pay official logo"
                    idPrefix="hero"
                  />
                  {/* Periodic diagonal glossy sheen sweep */}
                  <div
                    aria-hidden="true"
                    className="fp-logo-sheen pointer-events-none absolute inset-y-0 left-0 w-[44%]"
                  />
                </div>
              </div>
            </div>

            {/* 3-Column Trust Value Strip */}
            <div
              className="fp-enter fp-card-shadow mt-7 grid grid-cols-3 divide-x divide-slate-200/75 rounded-[22px] bg-white/95 px-2 py-4 backdrop-blur-[2px]"
              style={{ animationDelay: '270ms' }}
            >
              {t.trustItems.map((item) => {
                const Icon =
                  item.id === 'join'
                    ? Users
                    : item.id === 'payout'
                      ? Zap
                      : ShieldCheck;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col items-center justify-center px-1.5 text-center"
                  >
                    <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#dffbe5]">
                      <Icon
                        className={`h-[20px] w-[20px] ${
                          item.id === 'join'
                            ? 'text-[#0a8d2c] fill-[#0a8d2c]'
                            : item.id === 'payout'
                              ? 'text-[#0fb124] fill-[#0fb124]'
                              : 'text-[#0a8f2f]'
                        }`}
                        strokeWidth={2.2}
                      />
                    </div>
                    <span className="mt-2 text-[12px] font-bold leading-tight text-[#082f60] sm:text-[12.5px]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Primary Green Android APK Download Banner */}
            <div className="fp-enter mt-5" style={{ animationDelay: '340ms' }}>
              <a
                href={APK_DOWNLOAD_URL}
                download="FirstPay.apk"
                rel="noopener noreferrer"
                onClick={handleDirectDownload}
                className="fp-btn-gloss group relative flex h-[82px] w-full items-center overflow-hidden rounded-[22px] bg-gradient-to-r from-[#007c2d] via-[#0ea625] to-[#42dd08] px-5 text-left transition-transform duration-150 hover:scale-[1.015] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f7f24]"
              >
                {/* Periodic glossy shimmer glint across primary CTA */}
                <div
                  aria-hidden="true"
                  className="fp-cta-glint pointer-events-none absolute inset-y-0 left-0 w-[34%]"
                />
                {/* Darker emerald right geometric angle & halftone dot texture */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-[34%] bg-gradient-to-br from-[#067c32]/90 via-[#048836] to-[#005f27]"
                  style={{
                    clipPath: 'polygon(34% 0, 100% 0, 100% 100%, 0% 100%)',
                  }}
                />
              <div
                aria-hidden="true"
                className="fp-dot-pattern pointer-events-none absolute inset-y-0 right-[6%] w-[30%] opacity-85"
              />
              {/* Subtle top highlight gloss line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-[1px] h-[2px] rounded-full bg-white/35"
              />

              <div className="relative z-10 flex w-full items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center text-white">
                  <AndroidIcon className="h-[42px] w-[42px]" />
                </div>

                <div
                  aria-hidden="true"
                  className="h-10 w-[1px] shrink-0 bg-white/45"
                />

                <div className="min-w-0 flex-1">
                  <span className="block truncate text-[21px] font-extrabold leading-tight tracking-[-0.015em] text-white sm:text-[22px]">
                    {t.downloadTitle}
                  </span>
                  <span className="mt-0.5 block truncate text-[12px] font-semibold tracking-[0.06em] text-white/95">
                    {t.downloadMeta}
                  </span>
                </div>

                <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-white text-[#0c8d2a] shadow-md transition-transform duration-150 group-hover:translate-x-1">
                  <ChevronRight className="h-[22px] w-[22px]" strokeWidth={3} />
                </span>
              </div>
              </a>
            </div>
          </section>

          {/* Lower Sections wrapped over soft cyan/emerald silk ribbons */}
          <div className="relative mt-6">
            <LowerWavesBg />

            {/* Three Ways to Earn */}
            <section className="relative z-10 px-4">
              <Reveal>
                <SectionRibbon>{t.threeWaysRibbon}</SectionRibbon>
              </Reveal>

              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {t.waysToEarn.map((item, idx) => {
                  const isGreen = item.id === 'payout';
                  return (
                    <Reveal key={item.id} delayMs={idx * 75} className="h-full">
                      <div className="fp-card-shadow group flex h-full flex-col items-center rounded-[20px] bg-white/95 px-2 py-4 text-center backdrop-blur-[2px] transition-transform duration-200 hover:-translate-y-1">
                        <div
                          className={`flex h-[48px] w-[48px] items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-110 ${
                            isGreen ? 'bg-[#dcfbe4]' : 'bg-[#e1f1ff]'
                          }`}
                        >
                          {item.id === 'tasks' && (
                            <CircleCheck className="h-[24px] w-[24px] text-[#0c7ff2]" strokeWidth={2.3} />
                          )}
                          {item.id === 'payout' && (
                            <Zap className="h-[23px] w-[23px] fill-[#09a324] text-[#09a324]" strokeWidth={2} />
                          )}
                          {item.id === 'referral' && (
                            <Link2 className="h-[23px] w-[23px] -rotate-12 text-[#0c7ff2]" strokeWidth={2.5} />
                          )}
                        </div>
                        <h3 className="mt-3 text-[13.5px] font-extrabold leading-tight text-[#082f60] sm:text-[14px]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[11.5px] font-medium leading-tight text-slate-500">
                          {item.subtitle}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </section>

            {/* Why Choose Us */}
            <section className="relative z-10 mt-6 px-4">
              <Reveal>
                <SectionRibbon>{t.whyChooseRibbon}</SectionRibbon>
              </Reveal>

              <Reveal delayMs={80}>
                <div className="fp-card-shadow mt-3 divide-y divide-slate-200/70 rounded-[24px] bg-white/95 px-5 py-1.5 backdrop-blur-[2px]">
                  {t.whyChooseItems.map((item) => (
                    <div
                      key={item.id}
                      className="group flex items-start gap-3.5 py-4 transition-transform duration-200 hover:translate-x-0.5"
                    >
                      <div className="mt-0.5 flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#dffaf0] text-[#089e60] transition-transform duration-200 group-hover:scale-110">
                        {item.id === 'protection' && (
                          <Shield className="h-[19px] w-[19px]" strokeWidth={2.2} />
                        )}
                        {item.id === 'fast' && (
                          <Clock className="h-[19px] w-[19px]" strokeWidth={2.2} />
                        )}
                        {item.id === 'orders' && (
                          <Box className="h-[19px] w-[19px]" strokeWidth={2.2} />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-[15.5px] font-extrabold leading-snug text-[#082f60]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[13px] font-medium leading-[1.45] text-[#284569]/85">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </section>

            {/* Team Commission */}
            <section className="relative z-10 mt-6 px-4">
              <Reveal>
                <SectionRibbon>{t.teamCommissionRibbon}</SectionRibbon>
              </Reveal>

              <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                {t.teamCommissions.map((tier, idx) => {
                  const style = getTileThemeClasses(tier.theme);
                  return (
                    <Reveal key={`team-${tier.id}`} delayMs={idx * 80}>
                      <button
                        type="button"
                        onClick={() => setSelectedTier({ tier, kind: 'team' })}
                        className={`group relative flex w-full flex-col items-center justify-between overflow-hidden rounded-[22px] ${style.bg} ${style.shadow} px-2 py-4 text-white transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#082f60]`}
                      >
                        {/* Glossy curved corner sheen matching screenshot */}
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute -top-6 -right-6 h-16 w-16 rounded-full ${style.blob}`}
                        />
                        <div
                          aria-hidden="true"
                          className="fp-tile-sheen pointer-events-none absolute inset-0"
                        />

                        <span className="relative z-10 text-[13.5px] font-bold tracking-[0.01em] text-white/95">
                          {tier.label}
                        </span>
                        <span className="relative z-10 my-2 text-[32px] font-extrabold leading-none tracking-[-0.02em] tabular-nums drop-shadow-sm transition-transform duration-200 group-hover:scale-105">
                          {tier.rateText}
                        </span>
                        <span className="relative z-10 inline-flex items-center justify-center rounded-full bg-white/22 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-[2px] whitespace-nowrap">
                          {tier.tag}
                        </span>
                      </button>
                    </Reveal>
                  );
                })}
              </div>
            </section>

            {/* Recharge Rebate */}
            <section className="relative z-10 mt-6 px-4">
              <Reveal>
                <SectionRibbon>{t.rechargeRebateRibbon}</SectionRibbon>
              </Reveal>

              <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                {t.rechargeRebates.map((tier, idx) => {
                  const style = getTileThemeClasses(tier.theme);
                  return (
                    <Reveal key={`rebate-${tier.id}`} delayMs={idx * 80}>
                      <button
                        type="button"
                        onClick={() => setSelectedTier({ tier, kind: 'rebate' })}
                        className={`group relative flex w-full flex-col items-center justify-between overflow-hidden rounded-[22px] ${style.bg} ${style.shadow} px-2 py-4 text-white transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#082f60]`}
                      >
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute -top-6 -right-6 h-16 w-16 rounded-full ${style.blob}`}
                        />
                        <div
                          aria-hidden="true"
                          className="fp-tile-sheen pointer-events-none absolute inset-0"
                        />

                        <span className="relative z-10 text-[13.5px] font-bold tracking-[0.01em] text-white/95">
                          {tier.label}
                        </span>
                        <span className="relative z-10 my-2 text-[32px] font-extrabold leading-none tracking-[-0.02em] tabular-nums drop-shadow-sm transition-transform duration-200 group-hover:scale-105">
                          {tier.rateText}
                        </span>
                        <span className="relative z-10 inline-flex items-center justify-center rounded-full bg-white/22 px-3.5 py-1 text-[11px] font-semibold text-white backdrop-blur-[2px] whitespace-nowrap">
                          {tier.tag}
                        </span>
                      </button>
                    </Reveal>
                  );
                })}
              </div>
            </section>

            {/* Bottom Dark Navy & Emerald Conversion Banner */}
            <section className="relative z-10 mt-7 px-4">
              <Reveal>
                <div className="relative overflow-hidden rounded-[26px] bg-[#03265a] px-5 pt-7 pb-6 text-center shadow-[0_18px_36px_-14px_rgba(3,38,90,0.52)]">
                  {/* Internal diagonal emerald & teal sweeping curves matching screenshot 2 */}
                  <svg
                    viewBox="0 0 420 220"
                    preserveAspectRatio="none"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="cta-base" x1="0" y1="0" x2="420" y2="220" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#043366" />
                        <stop offset="48%" stopColor="#012456" />
                        <stop offset="100%" stopColor="#013e4b" />
                      </linearGradient>
                      <linearGradient id="cta-left-green" x1="0" y1="110" x2="170" y2="220" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#00c853" />
                        <stop offset="65%" stopColor="#007d4f" />
                        <stop offset="100%" stopColor="#00444f" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="cta-right-teal" x1="420" y1="0" x2="210" y2="210" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#009e60" />
                        <stop offset="55%" stopColor="#006e7d" stopOpacity="0.88" />
                        <stop offset="100%" stopColor="#012d5e" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <rect width="420" height="220" fill="url(#cta-base)" />
                    <path d="M0 0H140C95 36 42 74 0 112V0Z" fill="#00846f" opacity="0.65" />
                    <path d="M0 84C58 112 108 164 166 220H0V84Z" fill="url(#cta-left-green)" opacity="0.82" />
                    <path d="M420 0V148C346 130 278 96 228 0H420Z" fill="url(#cta-right-teal)" />
                    <path d="M420 96C358 118 294 168 232 220H420V96Z" fill="#009b44" opacity="0.45" />
                  </svg>

                  <div className="relative z-10">
                    <h2
                      className={`font-extrabold text-white ${
                        isBn ? 'text-[21px] leading-[1.35]' : 'text-[21.5px] leading-[1.28] sm:text-[23px]'
                      }`}
                      style={{ textWrap: 'balance' }}
                    >
                      <span className="block">{t.ctaTitleLine1}</span>
                      <span className="block">{t.ctaTitleLine2}</span>
                    </h2>
                    <p className="mt-2.5 text-[13.5px] font-medium text-white/85">
                      {t.ctaSubtitle}
                    </p>

                    <a
                      href={APK_DOWNLOAD_URL}
                      download="FirstPay.apk"
                      rel="noopener noreferrer"
                      onClick={handleDirectDownload}
                      className="fp-download-now-shadow relative mt-5 flex h-[56px] w-full items-center justify-center overflow-hidden rounded-[18px] bg-gradient-to-r from-[#02be5e] via-[#17eb7a] to-[#00cb52] px-6 text-[19px] font-extrabold tracking-[-0.01em] text-white transition-transform duration-150 hover:scale-[1.015] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <div
                        aria-hidden="true"
                        className="fp-cta-glint pointer-events-none absolute inset-y-0 left-0 w-[30%]"
                      />
                      <span className="relative z-10">{t.ctaButton}</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            </section>
          </div>
        </main>

        {/* Subtle non-blocking download started toast */}
        {downloadToast && (
          <div
            role="status"
            aria-live="polite"
            className="fp-modal-in fixed inset-x-0 bottom-22 z-50 mx-auto flex max-w-[380px] items-center gap-2.5 rounded-2xl bg-[#082f60] px-4 py-3 text-[13.5px] font-semibold text-white shadow-xl"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#13c43c] text-white">
              <Check className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
            <span className="truncate">{t.downloadModal.toastStarted}</span>
          </div>
        )}

        {/* Floating Bottom-Right Blue Support Robot Button with calm halo pulse */}
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 mx-auto flex max-w-[460px] justify-end px-4">
          <div className="pointer-events-auto relative">
            <span
              aria-hidden="true"
              className="fp-fab-ring pointer-events-none absolute inset-0 rounded-full bg-[#1e6fe8]/45"
            />
            <button
              type="button"
              onClick={() => setSupportOpen(true)}
              aria-label={t.support.title}
              className="relative flex h-[58px] w-[58px] items-center justify-center rounded-full bg-gradient-to-br from-[#0e57c4] to-[#1e6fe8] text-white shadow-[0_10px_24px_-4px_rgba(13,86,196,0.58)] ring-2 ring-white/25 transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e57c4]"
            >
              <SupportBotIcon className="h-[34px] w-[34px]" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Sheets & Modals */}
      <DownloadModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        content={t}
      />
      <JoinModal
        open={joinOpen}
        onClose={() => setJoinOpen(false)}
        onOpenDownload={() => setDownloadOpen(true)}
        content={t}
      />
      <SupportModal
        open={supportOpen}
        onClose={() => setSupportOpen(false)}
        content={t}
      />
      <CommissionCalculatorModal
        tier={selectedTier?.tier ?? null}
        kind={selectedTier?.kind ?? 'team'}
        onClose={() => setSelectedTier(null)}
        content={t}
      />
    </div>
  );
}
