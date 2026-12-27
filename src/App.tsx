import React, { useEffect, useState, useCallback } from 'react';
import {
  ArrowRight,
  PlayCircle,
  AlertTriangle,
  Bot,
  ChevronDown,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import {
  LEADERSHIP,
  PORTAL_META,
  SCENE_CAMERA_TARGETS,
  SceneKey,
  SERVICE_SCENES,
  ServiceId,
  STATS_SUMMARY,
} from './data/sancharData';
import { Header } from './components/layout/Header';
import { QuickTaskDock } from './components/layout/QuickTaskDock';
import { SancharPhone3D } from './components/three/SancharPhone3D';
import { StoryBannerStage } from './components/scenes/StoryBannerStage';
import { ImpactAndSupport } from './components/scenes/ImpactAndSupport';
import { AccessibilityPanel, A11yState } from './components/modals/AccessibilityPanel';
import { GuidedFormModal } from './components/modals/GuidedFormModal';
import {
  AiHelperDrawer,
  CookieBanner,
  ExternalLinkModal,
  SearchModal,
  VideoModal,
} from './components/modals/OtherModals';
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

export default function App() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [simpleMode, setSimpleMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [activeScene, setActiveScene] = useState<SceneKey>('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  const [a11yOpen, setA11yOpen] = useState(false);
  const [a11y, setA11y] = useState<A11yState>(DEFAULT_A11Y);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeForm, setActiveForm] = useState<ServiceId | null>(null);
  const [externalUrl, setExternalUrl] = useState<string | null>(null);
  const [videoTitle, setVideoTitle] = useState<string | null>(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [deliverablesOpen, setDeliverablesOpen] = useState(false);
  const [cookieVisible, setCookieVisible] = useState(true);

  // Sync accessibility state to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('a11y-high-contrast', a11y.highContrast);
    root.classList.toggle('a11y-invert', a11y.invert);
    root.classList.toggle('a11y-highlight-links', a11y.highlightLinks);
    root.classList.toggle('a11y-hide-images', a11y.hideImages);
    root.classList.toggle('a11y-big-cursor', a11y.bigCursor);
    root.style.setProperty('--ss-font-scale', String(a11y.fontScale));
    root.style.setProperty('--ss-saturation', String(a11y.saturation));
  }, [a11y]);

  // Controlled scroll observer for 3D camera choreography
  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const ids: SceneKey[] = [
      'hero',
      'banners',
      'leadership',
      'chakshu-fraud',
      'chakshu-spam',
      'ceir-block',
      'tafcop-sim',
      'imei-kym',
      'ricwin-intl',
      'wireline-isp',
      'trusted-contacts',
      'ai-helper',
      'impact',
      'mobile-app',
      'awareness',
      'about-faq',
      'gallery-footer',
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
      { threshold: [0.25, 0.5, 0.75], rootMargin: '-15% 0px -25% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((target: string) => {
    const el = document.getElementById(target);
    if (el) el.scrollIntoView({ behavior: simpleMode ? 'auto' : 'smooth', block: 'start' });
  }, [simpleMode]);

  const currentSceneMeta = SCENE_CAMERA_TARGETS[activeScene];

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#0B1F4D]">
      {/* SCENE 0: HEADER */}
      <Header
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'hi' : 'en'))}
        simpleMode={simpleMode}
        onToggleSimpleMode={() => setSimpleMode((v) => !v)}
        onOpenA11y={() => setA11yOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigate={handleNavigate}
        onOpenDeliverables={() => setDeliverablesOpen(true)}
      />

      {/* Scroll Progress Hairline */}
      <div className="fixed top-0 left-0 right-0 h-1 z-[60] bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#F59E0B] transition-all duration-150"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      <main id="main-content">
        {/* SCENE 1: HERO (7:00 AM) */}
        <section
          id="hero"
          className="relative overflow-hidden bg-[#F7F9FC] ss-dot-grid pt-8 pb-16 sm:pt-12 sm:pb-24 border-b border-[#D8E0EE]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[78vh]">
            {/* Left Copy & Instant Tasks */}
            <div className="lg:col-span-6 space-y-6 z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D8E0EE] shadow-sm text-xs font-extrabold text-[#0B1F4D]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#15803D]" />
                {lang === 'hi' ? 'संचार साथी · एक फ़ोन, एक दिन' : 'Scene 01 · 07:00 AM · One Phone, One Day'}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0B1F4D] leading-[1.08] tracking-tight">
                {lang === 'hi' ? (
                  <>हर भारतीय फ़ोन के लिए <span className="text-[#1457D9]">सरल सुरक्षा</span></>
                ) : (
                  <>Every telecom safety tool, <span className="text-[#1457D9]">one tap away.</span></>
                )}
              </h1>

              <p className="text-base sm:text-lg text-[#475569] max-w-xl leading-relaxed">
                Follow a day in the life of <strong>Meera</strong> (college student) and <strong>Dadaji</strong> (first-time senior user). Scroll to see how one 3D phone solves fraud calls, spam, stolen handsets, unknown SIMs, and spoofed numbers — or jump straight to any task below.
              </p>

              {/* Primary CTA Pair */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveForm('chakshu-fraud')}
                  className="ss-touch-target px-6 py-3.5 rounded-2xl bg-[#1457D9] hover:bg-[#0F46B3] text-white font-extrabold text-base flex items-center gap-2 shadow-lg shadow-[#1457D9]/25 transition-all"
                >
                  Start a Safety Task
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeliverablesOpen(true)}
                  className="ss-touch-target px-5 py-3.5 rounded-2xl bg-white hover:bg-[#FEF3C7] text-[#0B1F4D] border border-[#D8E0EE] font-extrabold text-sm sm:text-base flex items-center gap-2 transition-colors"
                >
                  <FileText className="w-5 h-5 text-[#F59E0B]" />
                  Zenigma Case Study
                </button>
              </div>

              {/* Hero Proof Strip */}
              <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
                <div className="p-3 rounded-2xl bg-white border border-[#D8E0EE]">
                  <div className="font-mono-tech font-extrabold text-lg sm:text-xl text-[#1457D9]">{STATS_SUMMARY.ceirBlocked}</div>
                  <div className="text-[11px] font-bold text-[#475569]">Phones Blocked</div>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-[#D8E0EE]">
                  <div className="font-mono-tech font-extrabold text-lg sm:text-xl text-[#B91C1C]">{STATS_SUMMARY.chakshuActions}</div>
                  <div className="text-[11px] font-bold text-[#475569]">Fraud Actions</div>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-[#D8E0EE]">
                  <div className="font-mono-tech font-extrabold text-lg sm:text-xl text-[#15803D]">{STATS_SUMMARY.tafcopResolved}</div>
                  <div className="text-[11px] font-bold text-[#475569]">SIMs Resolved</div>
                </div>
              </div>
            </div>

            {/* Right: Hero 3D Phone Stage OR Simple Mode Banner */}
            <div className="lg:col-span-6 h-[380px] sm:h-[480px] lg:h-[540px] relative">
              {simpleMode ? (
                <div className="w-full h-full flex items-center justify-center">
                  <img
                    src="/images/banners/banner-hero.jpg"
                    alt="Sanchar Saathi soft 3D phone waking in warm morning light"
                    className="w-full h-full object-cover rounded-3xl shadow-xl border border-[#D8E0EE]"
                  />
                </div>
              ) : (
                <SancharPhone3D activeScene={activeScene === 'hero' ? 'hero' : 'hero'} scrollProgress={scrollProgress} />
              )}

              <button
                type="button"
                onClick={() => handleNavigate('banners')}
                className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-[#475569] hover:text-[#0B1F4D] absolute bottom-2 left-1/2 -translate-x-1/2 bg-white/90 px-3.5 py-1.5 rounded-full border border-[#D8E0EE] shadow-sm"
              >
                <ChevronDown className="w-4 h-4 animate-bounce text-[#1457D9]" />
                Scroll the day
              </button>
            </div>
          </div>
        </section>

        {/* SCENE 2: AUTO-CHANGING OFFICIAL BANNER STAGE */}
        <StoryBannerStage
          onNavigate={handleNavigate}
          onExternalLink={setExternalUrl}
          simpleMode={simpleMode}
        />

        {/* SCENE 3: LEADERSHIP (Calm Flat Reveal — NO 3D on people) */}
        <section id="leadership" className="py-16 bg-[#F7F9FC] border-b border-[#D8E0EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#1457D9]">
                  Scene 03 · 07:50 AM · Civic Leadership
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F4D] mt-1">
                  Who Leads Department of Telecommunications
                </h2>
              </div>
              <span className="text-xs font-bold text-[#475569] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#15803D]" />
                Calm, dignified flat layout — zero 3D distortion on real people
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {LEADERSHIP.map((leader) => (
                <article key={leader.name} className="ss-card p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
                  <img
                    src={leader.photo}
                    alt={leader.name}
                    className="w-24 h-28 rounded-2xl object-cover border-2 border-[#D8E0EE] shrink-0"
                  />
                  <div className="space-y-2 text-center sm:text-left">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#1457D9]">
                      {leader.role}
                    </div>
                    <h3 className="text-xl font-extrabold text-[#0B1F4D]">{leader.name}</h3>
                    <p className="text-xs font-semibold text-[#475569]">{leader.title}</p>
                    <p className="text-xs text-[#64748B]">{leader.bio}</p>
                    <div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
                      {[
                        { label: 'X', url: leader.socials.x },
                        { label: 'Facebook', url: leader.socials.facebook },
                        { label: 'Instagram', url: leader.socials.instagram },
                      ].map((soc) => (
                        <button
                          key={soc.label}
                          type="button"
                          onClick={() => setExternalUrl(soc.url)}
                          className="px-3 py-1.5 rounded-lg bg-[#F7F9FC] border border-[#D8E0EE] hover:border-[#1457D9] text-xs font-bold text-[#0B1F4D] flex items-center gap-1"
                        >
                          {soc.label}
                          <ExternalLink className="w-3 h-3 text-[#64748B]" />
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SCENES 4–11: STICKY 3D PHONE + SCROLL-DRIVEN SERVICE STORYLINE */}
        <section className="relative bg-[#F7F9FC] py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: All 8 Core Service Scenes */}
              <div className="lg:col-span-6 space-y-12 sm:space-y-20">
                {SERVICE_SCENES.map((scene) => (
                  <article
                    key={scene.id}
                    id={scene.id}
                    className={`ss-card p-6 sm:p-8 scroll-mt-24 transition-all ${
                      activeScene === scene.id
                        ? 'ring-2 ring-[#1457D9]/40 shadow-2xl border-[#1457D9]/40'
                        : 'opacity-95'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span
                        className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full text-white"
                        style={{ backgroundColor: scene.accentColor }}
                      >
                        Scene {scene.sceneNumber} · {scene.timeStamp}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F7F9FC] border border-[#D8E0EE] text-[#0B1F4D]">
                          {scene.character}’s Story
                        </span>
                        {scene.badge && (
                          <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#92400E]">
                            {scene.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-sm font-semibold text-[#1457D9] mb-1">“{scene.storyLine}”</p>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F4D] leading-tight">
                      {scene.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#475569] mt-3 leading-relaxed">
                      {scene.description}
                    </p>

                    {scene.warning && (
                      <div className="mt-4 p-3.5 rounded-2xl bg-[#FEE2E2] border border-[#B91C1C]/35 text-xs sm:text-sm font-bold text-[#991B1B] flex items-start gap-2.5">
                        <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                        <span>{scene.warning}</span>
                      </div>
                    )}

                    {/* 3 Short Steps */}
                    <ul className="mt-5 space-y-2.5">
                      {scene.steps.map((st, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#0B1F4D]">
                          <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-1" />
                          <span>{st}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Proof Number Band */}
                    <div className="mt-6 p-4 rounded-2xl bg-[#F7F9FC] border border-[#D8E0EE] flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="font-mono-tech text-2xl sm:text-3xl font-extrabold" style={{ color: scene.accentColor }}>
                          {scene.proofStat}
                        </div>
                        <div className="text-xs font-bold text-[#475569]">{scene.proofLabel}</div>
                      </div>
                      {scene.secondaryStat && (
                        <div className="text-xs font-semibold text-[#0B1F4D] max-w-[190px] sm:text-right">
                          {scene.secondaryStat}
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveForm(scene.id)}
                        className="ss-touch-target px-5 py-3 rounded-xl text-white font-extrabold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity shadow-md"
                        style={{ backgroundColor: scene.accentColor }}
                      >
                        {scene.ctaLabel}
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setVideoTitle(scene.videoTitle)}
                        className="ss-touch-target px-4 py-3 rounded-xl bg-white border border-[#D8E0EE] hover:bg-[#EDF2F8] text-[#0B1F4D] font-bold text-sm flex items-center gap-2"
                      >
                        <PlayCircle className="w-4 h-4 text-[#1457D9]" />
                        {scene.secondaryCta || 'Watch Video'}
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Right Column: Sticky Controlled 3D Phone Stage */}
              <div className="hidden lg:block lg:col-span-6 sticky top-24">
                <div className="ss-card p-6 bg-white/90 backdrop-blur-sm h-[600px] flex flex-col">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EDF2F8]">
                    <div>
                      <div className="text-[11px] uppercase tracking-wider font-extrabold text-[#1457D9]">
                        Controlled 3D Stage · {currentSceneMeta.time}
                      </div>
                      <div className="text-lg font-extrabold text-[#0B1F4D]">{currentSceneMeta.label}</div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#F7F9FC] border border-[#D8E0EE] font-mono-tech text-xs font-bold text-[#0B1F4D]">
                      {Math.round(scrollProgress * 100)}%
                    </span>
                  </div>

                  <div className="flex-1 min-h-0">
                    {simpleMode ? (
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
                          alt={`Static illustration for ${currentSceneMeta.label}`}
                          className="w-full h-full object-cover rounded-2xl border border-[#D8E0EE]"
                        />
                      </div>
                    ) : (
                      <SancharPhone3D activeScene={activeScene} scrollProgress={scrollProgress} />
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#EDF2F8] flex flex-wrap gap-1.5 justify-center">
                    {SERVICE_SCENES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleNavigate(s.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                          activeScene === s.id
                            ? 'bg-[#0B1F4D] text-white'
                            : 'bg-[#F7F9FC] text-[#475569] hover:bg-[#E8EEF8]'
                        }`}
                      >
                        {s.shortTitle}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SCENE 12: AI HELPER SPOTLIGHT */}
        <section id="ai-helper" className="py-16 bg-[#EBF2FF] border-t border-[#D8E0EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#1457D9]">
                Scene 12 · 08:15 PM · Non-Blocking AI Helper
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F4D]">
                “Just tell me what happened.”
              </h2>
              <p className="text-sm sm:text-base text-[#475569]">
                Not sure whether to open Chakshu, CEIR, TAFCOP, or KYM? Describe the issue in everyday words and we’ll open the right guided form. <strong>Never share OTP, password, Aadhaar, or bank details.</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAiOpen(true)}
              className="ss-touch-target px-6 py-4 rounded-2xl bg-[#0B1F4D] hover:bg-[#1457D9] text-white font-extrabold flex items-center gap-2.5 shadow-lg shrink-0 transition-colors"
            >
              <Bot className="w-6 h-6 text-[#F59E0B]" />
              Open AI Helper
            </button>
          </div>
        </section>

        {/* SCENES 13–17: IMPACT, APP, AWARENESS, ABOUT/FAQ, GALLERY & FOOTER */}
        <ImpactAndSupport
          onExternalLink={setExternalUrl}
          onOpenVideo={setVideoTitle}
          onNavigate={handleNavigate}
        />
      </main>

      {/* STICKY QUICK TASK DOCK */}
      <QuickTaskDock
        onSelectService={(id) => setActiveForm(id)}
        onJump={handleNavigate}
        onOpenDeliverables={() => setDeliverablesOpen(true)}
      />

      {/* FLOATING AI HELPER BUTTON */}
      {!aiOpen && (
        <button
          type="button"
          onClick={() => setAiOpen(true)}
          className="fixed bottom-24 right-4 z-40 w-14 h-14 rounded-full bg-[#1457D9] hover:bg-[#0B1F4D] text-white shadow-xl border-2 border-white flex items-center justify-center transition-all hover:scale-105 no-print"
          aria-label="Open Sanchar Saathi AI Helper"
          title="Need help choosing a service?"
        >
          <Bot className="w-6 h-6" />
        </button>
      )}

      {/* NON-BLOCKING COOKIE CONSENT */}
      <CookieBanner visible={cookieVisible} onDismiss={() => setCookieVisible(false)} />

      {/* MODALS & DRAWERS */}
      <AccessibilityPanel
        open={a11yOpen}
        onClose={() => setA11yOpen(false)}
        state={a11y}
        onChange={setA11y}
        onReset={() => setA11y(DEFAULT_A11Y)}
        simpleMode={simpleMode}
        onToggleSimpleMode={() => setSimpleMode((v) => !v)}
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
      <AiHelperDrawer open={aiOpen} onClose={() => setAiOpen(false)} onSelectService={(id) => setActiveForm(id)} />
      <DeliverablesModal open={deliverablesOpen} onClose={() => setDeliverablesOpen(false)} />
    </div>
  );
}
