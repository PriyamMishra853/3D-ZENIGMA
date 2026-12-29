import React, { useEffect, useState } from 'react';
import {
  Search,
  Globe,
  Accessibility,
  Menu,
  X,
  Sparkles,
  Zap,
  Bot,
} from 'lucide-react';
import { Lang, UI_TEXT } from '../../data/i18n';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
  experienceMode: '3d' | 'lite';
  onToggleExperienceMode: () => void;
  onOpenA11y: () => void;
  onOpenSearch: () => void;
  onNavigate: (id: string) => void;
  onOpenAiPage: () => void;
  onOpenDeliverables: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  experienceMode,
  onToggleExperienceMode,
  onOpenA11y,
  onOpenSearch,
  onNavigate,
  onOpenAiPage,
  onOpenDeliverables,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = UI_TEXT[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navItems = [
    { id: 'hero', label: t.nav.home },
    { id: 'services-story', label: t.nav.services },
    { id: 'leadership', label: t.nav.about },
    { id: 'awareness', label: t.nav.aware },
    { id: 'faqs', label: t.nav.faqs },
    { id: 'mobile-app', label: t.nav.app },
    { id: 'impact', label: t.nav.stats },
    { id: 'partners', label: t.nav.links },
  ];

  const handleJump = (id: string) => {
    setMenuOpen(false);
    // Use requestAnimationFrame so drawer closes cleanly before scrolling
    requestAnimationFrame(() => onNavigate(id));
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skipLink}
      </a>

      <header
        id="ss-site-header"
        className={`sticky top-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white/98 backdrop-blur-md border-[#C8D5E8] shadow-md'
            : 'bg-white border-[#D4DEED]'
        }`}
      >
        {/* Authoritative Subtle Indian Gov Tricolor Top Hairline */}
        <div className="ss-tricolor-bar" aria-hidden="true" />

        {/* Official Top Identity Strip (collapses cleanly on scroll) */}
        {!scrolled && (
          <div className="hidden sm:block bg-[#0B1F4D] text-white text-[11px] font-semibold tracking-wide">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between gap-4">
              <span className="truncate">{t.govStrip}</span>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onOpenDeliverables}
                  className="text-[#FDE68A] hover:text-white underline underline-offset-2 transition-colors"
                >
                  {lang === 'hi' ? 'UX केस स्टडी' : 'UX Case Study'}
                </button>
                <span className="opacity-40">|</span>
                <a href="tel:1930" className="text-[#FCA5A5] hover:text-white font-bold">
                  {lang === 'hi' ? 'साइबर हेल्पलाइन: 1930' : 'Cyber Helpline: 1930'}
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Primary Header Bar */}
        <div className={`max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 ${scrolled ? 'py-2' : 'py-2.5 sm:py-3'}`}>
          {/* Brand Identity */}
          <button
            type="button"
            onClick={() => handleJump('hero')}
            className="flex items-center gap-2 sm:gap-2.5 text-left shrink-0 group ss-touch-target"
            aria-label={t.brandName}
          >
            <img
              src="/images/official/emblem-dark.png"
              alt="Government of India Emblem"
              className="h-8 sm:h-10 w-auto object-contain"
            />
            <img
              src="/images/official/sancharsaathi-logo.png"
              alt="Sanchar Saathi Official Logo"
              className="h-8 sm:h-10 w-auto object-contain group-hover:scale-[1.03] transition-transform"
            />
            <div className="hidden md:block leading-tight pl-1 border-l border-[#D4DEED]">
              <div className="text-sm font-extrabold text-[#0B1F4D]">{t.brandName}</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#1457D9]">
                {t.brandBadge}
              </div>
            </div>
          </button>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              className="ss-touch-target px-2.5 sm:px-3 rounded-xl border border-[#D4DEED] bg-[#F4F7FC] hover:bg-[#E8EEF8] text-[#0B1F4D] flex items-center gap-1.5 text-xs sm:text-sm font-bold transition-colors"
              aria-label={t.searchBtn}
            >
              <Search className="w-4 h-4 text-[#1457D9]" />
              <span className="hidden lg:inline">{t.searchBtn}</span>
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              className="ss-touch-target px-2.5 sm:px-3 rounded-xl border border-[#D4DEED] bg-[#F4F7FC] hover:bg-[#E8EEF8] text-[#0B1F4D] flex items-center gap-1.5 text-xs sm:text-sm font-extrabold transition-colors"
              aria-label="Toggle language English / Hindi"
            >
              <Globe className="w-4 h-4 text-[#1457D9]" />
              <span>{lang === 'hi' ? 'EN' : 'हिंदी'}</span>
            </button>

            {/* Single Persistent Experience Mode Toggle (3D Motion vs Lite Static) */}
            <button
              type="button"
              onClick={onToggleExperienceMode}
              className={`ss-touch-target px-2.5 sm:px-3.5 rounded-xl border flex items-center gap-1.5 text-xs sm:text-sm font-extrabold transition-all ${
                experienceMode === '3d'
                  ? 'bg-[#0B1F4D] text-white border-[#0B1F4D] hover:bg-[#1457D9]'
                  : 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/50 hover:bg-[#FDE68A]'
              }`}
              aria-pressed={experienceMode === '3d'}
              title={
                experienceMode === '3d'
                  ? 'Switch to Lite / Static Mode (no 3D canvas)'
                  : 'Switch to 3D / Full Motion Mode'
              }
            >
              {experienceMode === '3d' ? (
                <>
                  <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                  <span className="hidden sm:inline">{t.mode3d}</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 text-[#92400E]" />
                  <span className="hidden sm:inline">{t.modeLite}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenAiPage}
              className="hidden sm:flex ss-touch-target px-3 rounded-xl bg-[#1457D9] hover:bg-[#0F46B3] text-white items-center gap-1.5 text-xs sm:text-sm font-extrabold transition-colors"
            >
              <Bot className="w-4 h-4" />
              <span className="hidden md:inline">{t.nav.aiHelper}</span>
            </button>

            <button
              type="button"
              onClick={onOpenA11y}
              className="ss-touch-target w-11 rounded-xl border border-[#D4DEED] bg-[#F4F7FC] hover:bg-[#FEF3C7] text-[#0B1F4D] flex items-center justify-center transition-colors"
              aria-label={t.a11yLabel}
              title={t.a11yLabel}
            >
              <Accessibility className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="xl:hidden ss-touch-target w-11 rounded-xl bg-[#0B1F4D] hover:bg-[#1457D9] text-white flex items-center justify-center transition-colors"
              aria-label={menuOpen ? 'Close menu' : t.menuLabel}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Official Aligned Top Menu Bar (Desktop) */}
        <nav
          className="hidden xl:block bg-[#F4F7FC] border-t border-[#D4DEED]"
          aria-label="Official Sanchar Saathi Navigation"
        >
          <div className="max-w-7xl mx-auto px-6 flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                className="px-3.5 py-2.5 text-xs font-extrabold text-[#0B1F4D] hover:text-[#1457D9] hover:bg-white border-b-2 border-transparent hover:border-[#1457D9] transition-colors whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={onOpenAiPage}
              className="ml-auto px-3.5 py-2 text-xs font-extrabold text-[#1457D9] hover:bg-white flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Bot className="w-3.5 h-3.5" />
              {t.nav.aiHelper}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile / Tablet Slide Menu (NO full-screen trap — closes immediately on selection) */}
      {menuOpen && (
        <div className="fixed inset-0 z-[70] xl:hidden flex" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-[#071533]/55 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="relative ml-auto w-full max-w-xs bg-white h-full overflow-y-auto shadow-2xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between pb-3 border-b border-[#D4DEED]">
              <span className="font-extrabold text-base text-[#0B1F4D]">{t.brandName}</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="ss-touch-target w-10 rounded-xl border border-[#D4DEED] flex items-center justify-center"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJump(item.id)}
                  className="w-full text-left px-4 py-3 rounded-xl font-bold text-sm text-[#0B1F4D] hover:bg-[#EBF2FF] hover:text-[#1457D9] transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAiPage();
                }}
                className="w-full text-left px-4 py-3 rounded-xl font-extrabold text-sm bg-[#1457D9] text-white mt-2 flex items-center gap-2"
              >
                <Bot className="w-4 h-4" />
                {t.nav.aiHelper}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenDeliverables();
                }}
                className="w-full text-left px-4 py-3 rounded-xl font-bold text-sm bg-[#FEF3C7] text-[#92400E]"
              >
                {lang === 'hi' ? 'UX केस स्टडी देखें' : 'Open UX Case Study'}
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
