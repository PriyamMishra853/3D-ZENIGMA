import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight } from 'lucide-react';
import { BANNER_SLIDES } from '../../data/sancharData';

interface Props {
  onNavigate: (target: string) => void;
  onExternalLink: (url: string) => void;
  simpleMode: boolean;
}

export const StoryBannerStage: React.FC<Props> = ({ onNavigate, onExternalLink, simpleMode }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || simpleMode) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, simpleMode]);

  const current = BANNER_SLIDES[index];

  const handleAction = () => {
    if (current.target.startsWith('http')) {
      onExternalLink(current.target);
    } else {
      onNavigate(current.target);
    }
  };

  return (
    <section id="banners" className="py-16 sm:py-20 bg-white border-y border-[#D8E0EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#1457D9]">
              Scene 02 · 07:30 AM · Official Announcements & Notifications
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1F4D] mt-1">
              Interactive Banner Stage
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              className="ss-touch-target px-4 rounded-xl border border-[#D8E0EE] bg-[#F7F9FC] hover:bg-[#E8EEF8] text-[#0B1F4D] text-xs font-bold flex items-center gap-1.5"
              aria-label={paused ? 'Resume auto-play banners' : 'Pause auto-play banners'}
            >
              {paused ? <Play className="w-4 h-4 text-[#15803D]" /> : <Pause className="w-4 h-4 text-[#1457D9]" />}
              {paused ? 'Play' : 'Pause'}
            </button>
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length)}
              className="ss-touch-target w-11 rounded-xl border border-[#D8E0EE] bg-[#F7F9FC] hover:bg-[#0B1F4D] hover:text-white flex items-center justify-center transition-colors"
              aria-label="Previous banner"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((prev) => (prev + 1) % BANNER_SLIDES.length)}
              className="ss-touch-target w-11 rounded-xl border border-[#D8E0EE] bg-[#F7F9FC] hover:bg-[#0B1F4D] hover:text-white flex items-center justify-center transition-colors"
              aria-label="Next banner"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Interactive Banner Card */}
        <div
          className="relative rounded-3xl overflow-hidden border border-[#D8E0EE] shadow-xl bg-[#0B1F4D]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="grid lg:grid-cols-12 items-stretch">
            {/* Actual Official Banner Image (Clean Showcase) */}
            <div className="lg:col-span-8 relative bg-[#071533] aspect-[16/7] sm:aspect-[16/6.5] overflow-hidden">
              <img
                key={current.id}
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span
                  className="px-3 py-1 rounded-full text-xs font-extrabold text-white shadow-md"
                  style={{ backgroundColor: current.accent }}
                >
                  {current.tag}
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#0B1F4D]/85 text-white backdrop-blur-sm">
                  {index + 1} / {BANNER_SLIDES.length}
                </span>
              </div>
            </div>

            {/* Context + CTA Rail */}
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-4 bg-[#0B1F4D] text-white">
              <div className="space-y-3">
                {current.highlight && (
                  <div className="inline-block text-xs font-extrabold px-3 py-1 rounded-full bg-[#F59E0B] text-[#0B1F4D]">
                    {current.highlight}
                  </div>
                )}
                <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">{current.title}</h3>
                <p className="text-sm text-slate-200 leading-relaxed">{current.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={handleAction}
                className="ss-touch-target px-5 py-3 rounded-xl bg-white text-[#0B1F4D] hover:bg-[#F59E0B] font-extrabold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                {current.cta}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Progress Dots */}
          <div className="px-4 py-3 bg-[#071533] flex items-center justify-center gap-2 overflow-x-auto">
            {BANNER_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === index ? 'w-10 bg-[#F59E0B]' : 'w-2.5 bg-white/35 hover:bg-white/65'
                }`}
                aria-label={`Show banner ${idx + 1}: ${slide.tag}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
