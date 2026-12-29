import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight } from 'lucide-react';
import { BANNER_SLIDES } from '../../data/sancharData';
import { BANNER_HI, Lang, UI_TEXT } from '../../data/i18n';

interface Props {
  lang: Lang;
  onNavigate: (target: string) => void;
  onExternalLink: (url: string) => void;
  liteMode: boolean;
}

export const StoryBannerStage: React.FC<Props> = ({ lang, onNavigate, onExternalLink, liteMode }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = UI_TEXT[lang].banners;

  useEffect(() => {
    // Banner always gently moves even in lite mode (CSS transitions) unless user pauses
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, liteMode ? 5500 : 4200);
    return () => window.clearInterval(timer);
  }, [paused, liteMode]);

  const current = BANNER_SLIDES[index];
  const loc = lang === 'hi' ? BANNER_HI[current.id] : null;
  const title = loc?.title ?? current.title;
  const subtitle = loc?.subtitle ?? current.subtitle;
  const cta = loc?.cta ?? current.cta;
  const tag = loc?.tag ?? current.tag;
  const highlight = loc?.highlight ?? current.highlight;

  const handleAction = () => {
    if (current.target.startsWith('http')) {
      onExternalLink(current.target);
    } else {
      onNavigate(current.target);
    }
  };

  return (
    <section
      id="banners"
      className="relative z-10 py-8 sm:py-10 bg-white border-b border-[#D4DEED]"
      aria-label={t.title}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1457D9]">
              {t.eyebrow}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B1F4D]">
              {t.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              className="ss-touch-target px-3.5 rounded-xl border border-[#D4DEED] bg-[#F4F7FC] hover:bg-[#E8EEF8] text-[#0B1F4D] text-xs font-extrabold flex items-center gap-1.5"
              aria-label={paused ? t.play : t.pause}
            >
              {paused ? <Play className="w-3.5 h-3.5 text-[#15803D]" /> : <Pause className="w-3.5 h-3.5 text-[#1457D9]" />}
              <span>{paused ? t.play : t.pause}</span>
            </button>
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length)}
              className="ss-touch-target w-10 rounded-xl border border-[#D4DEED] bg-[#F4F7FC] hover:bg-[#0B1F4D] hover:text-white flex items-center justify-center transition-colors"
              aria-label={t.prev}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev + 1) % BANNER_SLIDES.length)}
              className="ss-touch-target w-10 rounded-xl border border-[#D4DEED] bg-[#F4F7FC] hover:bg-[#0B1F4D] hover:text-white flex items-center justify-center transition-colors"
              aria-label={t.next}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* FULL, UNCROPPED OFFICIAL BANNER FRAME */}
        <div
          className="rounded-2xl overflow-hidden border border-[#C8D5E8] shadow-lg bg-[#F4F7FC]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Complete Banner Image — zero hidden edges, zero text overlap */}
          <div className="relative w-full bg-[#071533] flex items-center justify-center overflow-hidden">
            <img
              key={current.id}
              src={current.image}
              alt={title}
              className="w-full h-auto max-h-[420px] object-contain block mx-auto transition-opacity duration-500"
            />
          </div>

          {/* Clean Caption & CTA Bar Underneath (Never Covers the Banner Art!) */}
          <div className="bg-[#0B1F4D] text-white px-5 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: current.accent }}
                >
                  {tag}
                </span>
                {highlight && (
                  <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#F59E0B] text-[#0B1F4D]">
                    {highlight}
                  </span>
                )}
              </div>
              <h3 className="text-base sm:text-lg font-extrabold leading-snug">{title}</h3>
              <p className="text-xs sm:text-sm text-slate-200 max-w-3xl">{subtitle}</p>
            </div>

            <button
              type="button"
              onClick={handleAction}
              className="ss-touch-target px-5 py-2.5 rounded-xl bg-white text-[#0B1F4D] hover:bg-[#F59E0B] font-extrabold text-sm flex items-center justify-center gap-2 shrink-0 transition-colors"
            >
              {cta}
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Indicator Dots */}
          <div className="px-4 py-2.5 bg-[#071533] flex items-center justify-center gap-2 overflow-x-auto">
            {BANNER_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === index ? 'w-9 bg-[#F59E0B]' : 'w-2 bg-white/35 hover:bg-white/65'
                }`}
                aria-label={`${idx + 1}: ${slide.tag}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
