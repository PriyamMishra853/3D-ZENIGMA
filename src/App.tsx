import React, { useEffect, useState, useCallback } from 'react';
import {
  ArrowRight,
  PlayCircle,
  AlertTriangle,
  Bot,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import {
  LEADERSHIP,
  SceneKey,
  SERVICE_SCENES,
  ServiceId,
  STATS_SUMMARY,
} from './data/sancharData';
import { Lang, LEADERSHIP_HI, SERVICE_HI, UI_TEXT } from './data/i18n';
import { Header } from './components/layout/Header';
import { QuickTaskDock } from './components/layout/QuickTaskDock';
import { SancharPhone3D } from './components/three/SancharPhone3D';
import { HeroPhoneInteractive } from './components/scenes/HeroPhoneInteractive';
import { StoryBannerStage } from './components/scenes/StoryBannerStage';
import { ImpactAndSupport } from './components/scenes/ImpactAndSupport';
import { AccessibilityPanel, A11yState } from './components/modals/AccessibilityPanel';
import { GuidedFormModal } from './components/modals/GuidedFormModal';
import { StartupNoticeModal } from './components/modals/StartupNoticeModal';
import {
  CookieBanner,
  ExternalLinkModal,
  SearchModal,
  VideoModal,
} from './components/modals/OtherModals';
import { AiHelperPage } from './components/pages/AiHelperPage';
import { DeliverablesModal } from './components/deliverables/DeliverablesModal';

const DEFAULT_A11Y: A11yState = {
  highContrast: false,
  invert: false,
  saturation: 1,
  fontScale: 1,
  highlightLinks: false,
  hideImages: false,
  bigCursor: false,
};

const EXPERIENCE_STORAGE_KEY = 'ss-experience-mode';
const STARTUP_STORAGE_KEY = 'ss-startup-dismissed-v2';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [experienceMode, setExperienceMode] = useState<'3d' | 'lite'>(() => {
    if (typeof window === 'undefined') return '3d';
    const saved = window.localStorage.getItem(EXPERIENCE_STORAGE_KEY);
    if (saved === '3d' || saved === 'lite') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'lite';
    }
    return '3d';
  });
  const liteMode = experienceMode === 'lite';

  const [startupOpen, setStartupOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(STARTUP_STORAGE_KEY) !== '1';
  });

  const [activeScene, setActiveScene] = useState<SceneKey>('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeLeaderIdx, setActiveLeaderIdx] = useState<number | null>(null);

  const [a11yOpen, setA11yOpen] = useState(false);
  const [a11y, setA11y] = useState<A11yState>(DEFAULT_A11Y);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeForm, setActiveForm] = useState<ServiceId | null>(null);
  const [externalUrl, setExternalUrl] = useState<string | null>(null);
  const [videoTitle, setVideoTitle] = useState<string | null>(null);
  const [aiPageOpen, setAiPageOpen] = useState(false);
  const [deliverablesOpen, setDeliverablesOpen] = useState(false);
  const [cookieVisible, setCookieVisible] = useState(true);

  const t = UI_TEXT[lang];

  // Persist experience mode
  useEffect(() => {
    window.localStorage.setItem(EXPERIENCE_STORAGE_KEY, experienceMode);
  }, [experienceMode]);

  // Sync language & accessibility attributes to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.classList.toggle('a11y-high-contrast', a11y.highContrast);
    root.classList.toggle('a11y-invert', a11y.invert);
    root.classList.toggle('a11y-highlight-links', a11y.highlightLinks);
    root.classList.toggle('a11y-hide-images', a11y.hideImages);
    root.classList.toggle('a11y-big-cursor', a11y.bigCursor);
    root.style.setProperty('--ss-font-scale', String(a11y.fontScale));
    root.style.setProperty('--ss-saturation', String(a11y.saturation));
  }, [lang, a11y]);

  // Smooth scroll progress for 3D choreography
  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active service inside the continuous scroll storytelling section
  useEffect(() => {
    const ids: SceneKey[] = [
      'hero',
      'chakshu-fraud',
      'chakshu-spam',
      'ceir-block',
      'tafcop-sim',
      'imei-kym',
      'ricwin-intl',
      'wireline-isp',
      'trusted-contacts',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as SceneKey;
          if (ids.includes(id)) setActiveScene(id);
        }
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: '-20% 0px -30% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Exact header-offset smooth navigation — zero blockers, zero hunting
  const handleNavigate = useCallback(
    (target: string) => {
      const el = document.getElementById(target);
      if (!el) return;
      const header = document.getElementById('ss-site-header');
      const offset = (header?.offsetHeight ?? 92) + 12;
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
      window.scrollTo({ top, behavior: liteMode ? 'auto' : 'smooth' });
    },
    [liteMode]
  );

  const handleDismissStartup = (dontShowAgain: boolean) => {
    if (dontShowAgain) {
      window.localStorage.setItem(STARTUP_STORAGE_KEY, '1');
    }
    setStartupOpen(false);
  };

  const toggleExperienceMode = () => {
    setExperienceMode((m) => (m === '3d' ? 'lite' : '3d'));
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#0B1F4D]">
      {/* HEADER (Always fixed/sticky cleanly to viewport — NO filter on body!) */}
      <Header
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'hi' : 'en'))}
        experienceMode={experienceMode}
        onToggleExperienceMode={toggleExperienceMode}
        onOpenA11y={() => setA11yOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigate={handleNavigate}
        onOpenAiPage={() => setAiPageOpen(true)}
        onOpenDeliverables={() => setDeliverablesOpen(true)}
      />

      {/* Scroll Progress Hairline */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none">
        <div
          className="h-full bg-[#F59E0B] transition-all duration-150"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Main Content Wrapper (saturation filter scoped here so position:fixed never breaks!) */}
      <main
        id="main-content"
        className="a11y-sat-wrap"
        data-sat-default={a11y.saturation === 1 ? 'true' : 'false'}
      >
        {/* 0. COMPLETELY VISIBLE INTERACTIVE OFFICIAL BANNER STAGE */}
        <StoryBannerStage
          lang={lang}
          onNavigate={handleNavigate}
          onExternalLink={setExternalUrl}
          liteMode={liteMode}
        />

        {/* 1. HERO SECTION WITH INTERACTIVE 3D PHONE & 8 RADIAL FEATURE PILLS */}
        <section
          id="hero"
          className="scroll-mt-28 relative overflow-hidden bg-gradient-to-b from-white via-[#F4F7FC] to-[#EEF3FB] ss-dot-grid py-12 sm:py-16 border-b border-[#D4DEED]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5 z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#C8D5E8] shadow-sm text-xs font-extrabold text-[#0B1F4D]">
                <ShieldCheck className="w-4 h-4 text-[#15803D]" />
                {t.hero.eyebrow}
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B1F4D] leading-[1.15] tracking-tight">
                {t.hero.titleStart}{' '}
                <span className="text-[#1457D9]">{t.hero.titleHighlight}</span>
              </h1>

              <p className="text-sm sm:text-base text-[#334155] max-w-xl leading-relaxed">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => handleNavigate('services-story')}
                  className="ss-touch-target px-6 py-3 rounded-xl bg-[#1457D9] hover:bg-[#0F46B3] text-white font-extrabold text-sm sm:text-base flex items-center gap-2 shadow-lg shadow-[#1457D9]/20 transition-all"
                >
                  {t.hero.ctaPrimary}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setAiPageOpen(true)}
                  className="ss-touch-target px-5 py-3 rounded-xl bg-[#0B1F4D] hover:bg-[#1457D9] text-white font-extrabold text-sm sm:text-base flex items-center gap-2 transition-colors"
                >
                  <Bot className="w-4 h-4 text-[#F59E0B]" />
                  {t.hero.ctaAi}
                </button>
                <button
                  type="button"
                  onClick={() => setDeliverablesOpen(true)}
                  className="ss-touch-target px-4 py-3 rounded-xl bg-white hover:bg-[#FEF3C7] text-[#0B1F4D] border border-[#C8D5E8] font-bold text-sm flex items-center gap-1.5 transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#F59E0B]" />
                  {lang === 'hi' ? 'UX केस स्टडी' : 'Case Study'}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-2 max-w-lg">
                <div className="p-3 rounded-2xl bg-white border border-[#D4DEED]">
                  <div className="font-mono-tech font-extrabold text-base sm:text-xl text-[#1457D9]">
                    {STATS_SUMMARY.ceirBlocked}
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-bold text-[#475569]">
                    {t.hero.statBlocked}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-[#D4DEED]">
                  <div className="font-mono-tech font-extrabold text-base sm:text-xl text-[#B91C1C]">
                    {STATS_SUMMARY.chakshuActions}
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-bold text-[#475569]">
                    {t.hero.statActions}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-[#D4DEED]">
                  <div className="font-mono-tech font-extrabold text-base sm:text-xl text-[#15803D]">
                    {STATS_SUMMARY.tafcopResolved}
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-bold text-[#475569]">
                    {t.hero.statResolved}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroPhoneInteractive
                lang={lang}
                liteMode={liteMode}
                onSelectService={(id) => setActiveForm(id)}
              />
            </div>
          </div>
        </section>

        {/* 2. DoT LEADERSHIP — PORTRAIT ZOOM + HIGH-CONTRAST GLASSMORPHISM OVERLAY */}
        <section id="leadership" className="scroll-mt-28 py-16 bg-white border-b border-[#D4DEED]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#1457D9]">
                  {t.leadership.eyebrow}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F4D] mt-1">
                  {t.leadership.title}
                </h2>
              </div>
              <span className="text-xs font-bold text-[#475569]">{t.leadership.hint}</span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {LEADERSHIP.map((leader, idx) => {
                const hi = lang === 'hi' ? LEADERSHIP_HI[idx] : null;
                const role = hi?.role ?? leader.role;
                const title = hi?.title ?? leader.title;
                const bio = hi?.bio ?? leader.bio;
                const isRevealed = activeLeaderIdx === idx;
                return (
                  <article
                    key={leader.name}
                    tabIndex={0}
                    onClick={() => setActiveLeaderIdx(isRevealed ? null : idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveLeaderIdx(isRevealed ? null : idx);
                      }
                    }}
                    className="group relative rounded-3xl overflow-hidden border border-[#C8D5E8] shadow-md bg-[#0B1F4D] cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#F59E0B]/60 h-[340px] sm:h-[360px]"
                  >
                    {/* Subtle Portrait Zoom on Hover/Focus/Tap */}
                    <img
                      src={leader.photo}
                      alt={leader.name}
                      className={`w-full h-full object-cover object-top transition-transform duration-700 ${
                        isRevealed ? 'scale-105' : 'group-hover:scale-105 group-focus:scale-105'
                      }`}
                    />

                    {/* Default Bottom Name Strip */}
                    <div
                      className={`absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#071533] via-[#071533]/80 to-transparent text-white transition-opacity duration-300 ${
                        isRevealed ? 'opacity-0' : 'group-hover:opacity-0 group-focus:opacity-0'
                      }`}
                    >
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#FDE68A]">
                        {role}
                      </div>
                      <h3 className="text-xl font-extrabold">{leader.name}</h3>
                    </div>

                    {/* High-Contrast Glassmorphism Reveal Overlay */}
                    <div
                      className={`ss-glass-dark absolute inset-0 p-6 flex flex-col justify-end gap-3 text-white transition-opacity duration-300 ${
                        isRevealed
                          ? 'opacity-100 pointer-events-auto'
                          : 'opacity-0 group-hover:opacity-100 group-focus:opacity-100'
                      }`}
                    >
                      <span className="inline-block w-fit text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F59E0B] text-[#0B1F4D]">
                        {role}
                      </span>
                      <h3 className="text-2xl font-extrabold">{leader.name}</h3>
                      <p className="text-xs font-bold text-[#93C5FD]">{title}</p>
                      <p className="text-sm text-slate-100 leading-relaxed">{bio}</p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {[
                          { label: 'X', url: leader.socials.x },
                          { label: 'Facebook', url: leader.socials.facebook },
                          { label: 'Instagram', url: leader.socials.instagram },
                        ].map((soc) => (
                          <button
                            key={soc.label}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setExternalUrl(soc.url);
                            }}
                            className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white text-white hover:text-[#0B1F4D] text-xs font-extrabold flex items-center gap-1.5 border border-white/25 transition-colors"
                          >
                            {soc.label}
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. CONTINUOUS SCROLL-DRIVEN 3D STORYTELLING (NO scene numbers / timestamps / debug indicators) */}
        <section
          id="services-story"
          className="scroll-mt-28 relative overflow-clip bg-gradient-to-b from-[#0B1F4D] via-[#0E265B] to-[#0B1F4D] text-white py-16 lg:py-24"
        >
          {/* Subtle, Muted, Looping Storyline Kinetic Atmosphere */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="ss-video-bg-orb absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-[#1457D9]/25 blur-3xl" />
            <div
              className="ss-video-bg-orb absolute bottom-0 -right-24 w-[520px] h-[520px] rounded-full bg-[#F59E0B]/15 blur-3xl"
              style={{ animationDelay: '-6s' }}
            />
            <div
              className="ss-video-bg-orb absolute top-1/2 left-1/3 w-[380px] h-[380px] rounded-full bg-[#15803D]/15 blur-3xl"
              style={{ animationDelay: '-11s' }}
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#FDE68A]">
                {t.services.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                {t.services.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-200">{t.services.subtitle}</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Continuous Flow of 8 Citizen Service Cards */}
              <div className="lg:col-span-6 space-y-8 sm:space-y-12">
                {SERVICE_SCENES.map((scene) => {
                  const hi = lang === 'hi' ? SERVICE_HI[scene.id] : null;
                  const shortTitle = hi?.shortTitle ?? scene.shortTitle;
                  const title = hi?.title ?? scene.title;
                  const storyLine = hi?.storyLine ?? scene.storyLine;
                  const description = hi?.description ?? scene.description;
                  const steps = hi?.steps ?? scene.steps;
                  const proofLabel = hi?.proofLabel ?? scene.proofLabel;
                  const secondaryStat = hi?.secondaryStat ?? scene.secondaryStat;
                  const ctaLabel = hi?.ctaLabel ?? scene.ctaLabel;
                  const secondaryCta = hi?.secondaryCta ?? scene.secondaryCta;
                  const warning = hi?.warning ?? scene.warning;
                  const isActive = activeScene === scene.id;

                  return (
                    <article
                      key={scene.id}
                      id={scene.id}
                      className={`scroll-mt-28 rounded-3xl p-6 sm:p-7 border transition-all duration-300 ${
                        isActive
                          ? 'bg-white text-[#0B1F4D] border-[#F59E0B] shadow-2xl'
                          : 'bg-white/10 text-white border-white/15 backdrop-blur-md hover:bg-white/15'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span
                          className="text-xs font-extrabold px-3 py-1 rounded-full text-white"
                          style={{ backgroundColor: scene.accentColor }}
                        >
                          {shortTitle}
                        </span>
                        {scene.badge && (
                          <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E]">
                            {scene.badge}
                          </span>
                        )}
                      </div>

                      <p className={`text-sm font-semibold mb-1 ${isActive ? 'text-[#1457D9]' : 'text-[#93C5FD]'}`}>
                        {storyLine}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">{title}</h3>
                      <p className={`text-sm mt-2 leading-relaxed ${isActive ? 'text-[#334155]' : 'text-slate-200'}`}>
                        {description}
                      </p>

                      {warning && (
                        <div className="mt-4 p-3 rounded-xl bg-[#FEE2E2] border border-[#B91C1C]/35 text-xs font-bold text-[#991B1B] flex items-start gap-2">
                          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{warning}</span>
                        </div>
                      )}

                      <ul className="mt-4 space-y-2">
                        {steps.map((st, idx) => (
                          <li key={idx} className={`flex items-start gap-2 text-xs sm:text-sm ${isActive ? 'text-[#0B1F4D]' : 'text-slate-100'}`}>
                            <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                            <span>{st}</span>
                          </li>
                        ))}
                      </ul>

                      <div className={`mt-5 p-3.5 rounded-2xl flex flex-wrap items-center justify-between gap-2 ${
                        isActive ? 'bg-[#F4F7FC] border border-[#D4DEED]' : 'bg-white/10 border border-white/15'
                      }`}>
                        <div>
                          <div className="font-mono-tech text-xl sm:text-2xl font-extrabold" style={{ color: isActive ? scene.accentColor : '#FDE68A' }}>
                            {scene.proofStat}
                          </div>
                          <div className={`text-[11px] font-bold ${isActive ? 'text-[#475569]' : 'text-slate-300'}`}>
                            {proofLabel}
                          </div>
                        </div>
                        {secondaryStat && (
                          <div className={`text-xs font-semibold ${isActive ? 'text-[#0B1F4D]' : 'text-slate-200'}`}>
                            {secondaryStat}
                          </div>
                        )}
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveForm(scene.id)}
                          className="ss-touch-target px-5 py-2.5 rounded-xl text-white font-extrabold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity shadow-md"
                          style={{ backgroundColor: scene.accentColor }}
                        >
                          {ctaLabel}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setVideoTitle(scene.videoTitle)}
                          className={`ss-touch-target px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 border transition-colors ${
                            isActive
                              ? 'bg-white border-[#C8D5E8] text-[#0B1F4D] hover:bg-[#F4F7FC]'
                              : 'bg-white/10 border-white/25 text-white hover:bg-white/20'
                          }`}
                        >
                          <PlayCircle className="w-4 h-4" />
                          {secondaryCta || t.services.actionVideo}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Right Sticky Smooth 3D Phone Showcase (Zero debug numbers/timestamps!) */}
              <div className="hidden lg:block lg:col-span-6 sticky top-28">
                <div className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md p-6 h-[560px] flex flex-col">
                  <div className="flex-1 min-h-0">
                    {liteMode ? (
                      <div className="w-full h-full flex items-center justify-center p-4">
                        <img
                          src={
                            activeScene === 'chakshu-fraud' || activeScene === 'chakshu-spam'
                              ? '/images/banners/banner-chakshu.jpg'
                              : activeScene === 'ceir-block' || activeScene === 'tafcop-sim'
                              ? '/images/banners/banner-ceir.jpg'
                              : activeScene === 'wireline-isp' || activeScene === 'trusted-contacts'
                              ? '/images/banners/banner-network.jpg'
                              : '/images/banners/banner-hero.jpg'
                          }
                          alt="Sanchar Saathi service illustration"
                          className="w-full h-full object-cover rounded-2xl border border-white/20"
                        />
                      </div>
                    ) : (
                      <SancharPhone3D activeScene={activeScene} scrollProgress={scrollProgress} zoomed />
                    )}
                  </div>

                  {/* Clean Pill Switcher for Quick Service Jump */}
                  <div className="pt-4 border-t border-white/15 flex flex-wrap gap-1.5 justify-center">
                    {SERVICE_SCENES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleNavigate(s.id)}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors ${
                          activeScene === s.id
                            ? 'bg-[#F59E0B] text-[#0B1F4D]'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        {(lang === 'hi' ? SERVICE_HI[s.id]?.shortTitle : null) ?? s.shortTitle}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. DEDICATED AI HELPER SPOTLIGHT */}
        <section id="ai-helper" className="scroll-mt-28 py-14 bg-[#EBF2FF] border-t border-[#D4DEED]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#1457D9]">
                {t.aiSection.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F4D]">
                {t.aiSection.title}
              </h2>
              <p className="text-sm sm:text-base text-[#334155]">
                {t.aiSection.subtitle} <strong>{t.aiSection.warning}</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAiPageOpen(true)}
              className="ss-touch-target px-6 py-4 rounded-2xl bg-[#0B1F4D] hover:bg-[#1457D9] text-white font-extrabold flex items-center gap-2.5 shadow-lg shrink-0 transition-colors"
            >
              <Bot className="w-6 h-6 text-[#F59E0B]" />
              {t.aiSection.button}
            </button>
          </div>
        </section>

        {/* 5. DYNAMIC STATS, VISITOR COUNT-UP, INDIA MAP, APP, 17 AWARENESS, WHATSAPP FAQ, GALLERY, MARQUEE, FOOTER */}
        <ImpactAndSupport
          lang={lang}
          liteMode={liteMode}
          onExternalLink={setExternalUrl}
          onNavigate={handleNavigate}
        />
      </main>

      {/* PINNED VIEWPORT QUICK TASK DOCK */}
      <QuickTaskDock
        lang={lang}
        onSelectService={(id) => setActiveForm(id)}
        onOpenAiPage={() => setAiPageOpen(true)}
      />

      {/* NON-BLOCKING COOKIE CONSENT */}
      <CookieBanner visible={cookieVisible} onDismiss={() => setCookieVisible(false)} />

      {/* FIXED STARTUP POPUP DIALOG */}
      <StartupNoticeModal
        open={startupOpen}
        lang={lang}
        onDismiss={handleDismissStartup}
        onOpenAi={() => setAiPageOpen(true)}
      />

      {/* DEDICATED AI HELPER PAGE + 3D MASCOT */}
      <AiHelperPage
        open={aiPageOpen}
        lang={lang}
        liteMode={liteMode}
        onClose={() => setAiPageOpen(false)}
        onOpenServiceForm={(id) => setActiveForm(id)}
      />

      {/* MODALS */}
      <AccessibilityPanel
        open={a11yOpen}
        onClose={() => setA11yOpen(false)}
        state={a11y}
        onChange={setA11y}
        onReset={() => setA11y(DEFAULT_A11Y)}
        simpleMode={liteMode}
        onToggleSimpleMode={toggleExperienceMode}
      />
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectService={(id) => setActiveForm(id)}
        onJump={handleNavigate}
      />
      <GuidedFormModal serviceId={activeForm} onClose={() => setActiveForm(null)} />
      <ExternalLinkModal url={externalUrl} onClose={() => setExternalUrl(null)} />
      <VideoModal videoTitle={videoTitle} onClose={() => setVideoTitle(null)} />
      <DeliverablesModal open={deliverablesOpen} onClose={() => setDeliverablesOpen(false)} />
    </div>
  );
}
