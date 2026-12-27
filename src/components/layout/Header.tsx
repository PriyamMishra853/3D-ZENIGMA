import React, { useEffect, useState } from 'react';
import {
  Search,
  Globe,
  Accessibility,
  Menu,
  X,
  Sparkles,
  FileText,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { MENU_GROUPS, ORIGINAL_TOP_MENU, PORTAL_META } from '../../data/sancharData';

interface HeaderProps {
  lang: 'en' | 'hi';
  onToggleLang: () => void;
  simpleMode: boolean;
  onToggleSimpleMode: () => void;
  onOpenA11y: () => void;
  onOpenSearch: () => void;
  onNavigate: (id: string) => void;
  onOpenDeliverables: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  simpleMode,
  onToggleSimpleMode,
  onOpenA11y,
  onOpenSearch,
  onNavigate,
  onOpenDeliverables,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleJump = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-[#D8E0EE] shadow-md py-2'
            : 'bg-[#F7F9FC]/95 backdrop-blur-sm border-[#D8E0EE]/80 py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
          {/* Left: Official Identity */}
          <button
            type="button"
            onClick={() => handleJump('hero')}
            className="flex items-center gap-3 text-left group ss-touch-target shrink-0"
            aria-label="Go to Sanchar Saathi Home"
          >
            <div className="flex items-center gap-2 shrink-0">
              <img
                src="/images/official/emblem-dark.png"
                alt="Government of India Emblem"
                className="h-9 sm:h-10 w-auto object-contain"
              />
              <img
                src="/images/official/sancharsaathi-logo.png"
                alt="Sanchar Saathi Official Logo"
                className="h-9 sm:h-10 w-auto object-contain group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="leading-tight">
              <div className="text-[11px] uppercase tracking-wider font-semibold text-[#475569] hidden sm:block">
                {PORTAL_META.department} · India
              </div>
              <div className="text-lg sm:text-xl font-extrabold text-[#0B1F4D] flex items-center gap-2">
                <span>{lang === 'hi' ? PORTAL_META.nameHi : PORTAL_META.name}</span>
                <span className="hidden md:inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/40">
                  DoT Portal
                </span>
              </div>
            </div>
          </button>

          {/* Center: Desktop 4 Citizen-Needs Quick Nav */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Primary Citizen Navigation">
            {MENU_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => handleJump(g.items[0].target)}
                className="px-3.5 py-2 rounded-xl text-sm font-bold text-[#0B1F4D] hover:bg-[#E8EEF8] transition-colors ss-touch-target"
              >
                {lang === 'hi' ? g.labelHi : g.label}
              </button>
            ))}
            <button
              type="button"
              onClick={onOpenDeliverables}
              className="px-3.5 py-2 rounded-xl text-sm font-bold text-[#1457D9] bg-[#EBF2FF] hover:bg-[#DBEAFE] transition-colors flex items-center gap-1.5 ss-touch-target"
            >
              <FileText className="w-4 h-4" />
              UX Case Study
            </button>
          </nav>

          {/* Right: Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              className="ss-touch-target px-3 rounded-xl border border-[#D8E0EE] bg-white hover:bg-[#EDF2F8] text-[#0B1F4D] flex items-center gap-2 text-sm font-semibold transition-colors"
              aria-label="Search services, FAQs, and documents"
            >
              <Search className="w-4 h-4 text-[#1457D9]" />
              <span className="hidden md:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              className="ss-touch-target px-2.5 sm:px-3 rounded-xl border border-[#D8E0EE] bg-white hover:bg-[#EDF2F8] text-[#0B1F4D] flex items-center gap-1.5 text-sm font-bold transition-colors"
              aria-label="Toggle language between English and Hindi"
              title="Toggle EN / हिंदी"
            >
              <Globe className="w-4 h-4 text-[#1457D9]" />
              <span>{lang === 'hi' ? 'EN' : 'हिंदी'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleSimpleMode}
              className={`ss-touch-target px-2.5 sm:px-3 rounded-xl border flex items-center gap-1.5 text-xs sm:text-sm font-bold transition-colors ${
                simpleMode
                  ? 'bg-[#15803D] text-white border-[#15803D]'
                  : 'bg-white text-[#0B1F4D] border-[#D8E0EE] hover:bg-[#EDF2F8]'
              }`}
              aria-pressed={simpleMode}
              title="Turn off 3D & motion for simple large cards"
            >
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">{simpleMode ? 'Simple: ON' : 'Simple Mode'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenA11y}
              className="ss-touch-target w-12 rounded-xl border border-[#D8E0EE] bg-white hover:bg-[#FEF3C7] text-[#0B1F4D] flex items-center justify-center transition-colors"
              aria-label="Open Accessibility Tools"
              title="Accessibility Options"
            >
              <Accessibility className="w-5 h-5 text-[#0B1F4D]" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="ss-touch-target w-12 rounded-xl bg-[#0B1F4D] hover:bg-[#1457D9] text-white flex items-center justify-center transition-colors"
              aria-label={menuOpen ? 'Close full menu' : 'Open full menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full Navigation Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[70] flex">
          <div
            className="fixed inset-0 bg-[#071533]/60 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="relative ml-auto w-full max-w-2xl bg-[#F7F9FC] h-full overflow-y-auto shadow-2xl p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-[#D8E0EE] pb-4">
              <div>
                <h2 className="text-2xl font-extrabold text-[#0B1F4D]">All Citizen Services & Links</h2>
                <p className="text-sm text-[#475569]">Reorganized from 10 siloed menus into 4 citizen needs</p>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="ss-touch-target w-12 rounded-xl bg-white border border-[#D8E0EE] flex items-center justify-center hover:bg-[#FEE2E2]"
                aria-label="Close menu"
              >
                <X className="w-6 h-6 text-[#0B1F4D]" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {MENU_GROUPS.map((group) => (
                <div key={group.id} className="ss-card p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: group.accent }}
                    />
                    <h3 className="font-extrabold text-lg text-[#0B1F4D]">
                      {lang === 'hi' ? group.labelHi : group.label}
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => handleJump(item.target)}
                          className="w-full text-left p-2.5 rounded-xl hover:bg-[#EBF2FF] flex items-start justify-between gap-2 transition-colors group"
                        >
                          <div>
                            <div className="text-sm font-bold text-[#0B1F4D] group-hover:text-[#1457D9]">
                              {item.label}
                            </div>
                            <div className="text-xs text-[#475569] leading-snug">{item.desc}</div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="ss-card p-5 bg-[#0B1F4D] text-white">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#F59E0B] font-bold">
                    Zenigma IIT Roorkee Deliverables
                  </div>
                  <div className="text-lg font-bold">
                    Audit, Wireframes, Architecture, Flow & Before/After
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenDeliverables();
                  }}
                  className="ss-touch-target px-5 py-2.5 rounded-xl bg-[#F59E0B] text-[#0B1F4D] font-extrabold hover:bg-[#FBBF24] transition-colors"
                >
                  Open Case Study
                </button>
              </div>
            </div>

            <div className="border-t border-[#D8E0EE] pt-4">
              <div className="text-xs uppercase tracking-wider font-bold text-[#475569] mb-2">
                Original Portal Menu Map (100% Preserved)
              </div>
              <div className="flex flex-wrap gap-2">
                {ORIGINAL_TOP_MENU.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleJump(m.toLowerCase().includes('faq') ? 'about-faq' : m.toLowerCase().includes('app') ? 'mobile-app' : m.toLowerCase().includes('aware') ? 'awareness' : m.toLowerCase().includes('gallery') ? 'gallery-footer' : m.toLowerCase().includes('fraud') ? 'chakshu-fraud' : 'hero')}
                    className="px-3 py-1.5 rounded-lg bg-white border border-[#D8E0EE] text-xs font-semibold text-[#0B1F4D] hover:border-[#1457D9]"
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
