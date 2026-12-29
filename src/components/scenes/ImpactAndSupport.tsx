import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Mail,
  Phone,
  Clock,
  ShieldCheck,
  ExternalLink,
  X,
} from 'lucide-react';
import {
  APP_CIRCLE_STATS,
  AWARENESS_ITEMS,
  FOOTER_LINKS,
  GALLERY_ITEMS,
  LSA_CONNECTION_STATS,
  PORTAL_META,
  STATE_CEIR_STATS,
  USEFUL_LOGOS,
} from '../../data/sancharData';
import { AWARENESS_HI, Lang, UI_TEXT } from '../../data/i18n';
import { InteractiveTrendChart, VisitorCounterAndMap } from './InteractiveCharts';
import { WhatsAppFaq } from './WhatsAppFaq';

interface Props {
  lang: Lang;
  liteMode: boolean;
  onExternalLink: (url: string) => void;
  onNavigate: (id: string) => void;
}

export const ImpactAndSupport: React.FC<Props> = ({
  lang,
  liteMode,
  onExternalLink,
  onNavigate,
}) => {
  const t = UI_TEXT[lang];
  const [selectedAware, setSelectedAware] = useState<(typeof AWARENESS_ITEMS)[0] | null>(null);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);

  // Automatic page-turning slide transition for Image Gallery
  useEffect(() => {
    if (galleryPaused) return;
    const timer = window.setInterval(() => {
      setGalleryIdx((prev) => (prev + 1) % GALLERY_ITEMS.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [galleryPaused]);

  const row1Logos = USEFUL_LOGOS.slice(0, 6);
  const row2Logos = USEFUL_LOGOS.slice(5);

  return (
    <>
      {/* DYNAMIC PORTAL STATISTICS, VISITOR COUNT-UP & PULSING INDIA MAP */}
      <section id="impact" className="scroll-mt-28 py-16 sm:py-20 bg-white border-t border-[#D4DEED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#1457D9]">
              {t.stats.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1F4D] mt-1">
              {t.stats.title}
            </h2>
            <p className="text-sm text-[#475569] mt-1">{t.stats.subtitle}</p>
          </div>

          <VisitorCounterAndMap lang={lang} />
          <InteractiveTrendChart lang={lang} />

          {/* Clean Data Tables */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="ss-card p-5 overflow-x-auto">
              <h3 className="text-base sm:text-lg font-extrabold text-[#0B1F4D] mb-3">{t.stats.ceirTable}</h3>
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="text-[11px] uppercase text-[#64748B] border-b border-[#D4DEED]">
                  <tr>
                    <th className="py-2 pr-3">{lang === 'hi' ? 'राज्य / केंद्र शासित' : 'State / UT'}</th>
                    <th className="py-2 pr-3 text-right">{lang === 'hi' ? 'ब्लॉक' : 'Blocked'}</th>
                    <th className="py-2 pr-3 text-right">{lang === 'hi' ? 'ट्रेस' : 'Traced'}</th>
                    <th className="py-2 text-right">{lang === 'hi' ? 'रिकवरी %' : 'Recovery %'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF2F8]">
                  {STATE_CEIR_STATS.map((row) => (
                    <tr key={row.state} className="hover:bg-[#F4F7FC]">
                      <td className="py-2.5 pr-3 font-bold text-[#0B1F4D]">{row.state}</td>
                      <td className="py-2.5 pr-3 text-right font-mono-tech">{row.blocked.toLocaleString('en-IN')}</td>
                      <td className="py-2.5 pr-3 text-right font-mono-tech text-[#1457D9]">{row.traced.toLocaleString('en-IN')}</td>
                      <td className="py-2.5 text-right font-mono-tech font-bold text-[#15803D]">{row.pct}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="ss-card p-5 overflow-x-auto">
              <h3 className="text-base sm:text-lg font-extrabold text-[#0B1F4D] mb-3">{t.stats.lsaTable}</h3>
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="text-[11px] uppercase text-[#64748B] border-b border-[#D4DEED]">
                  <tr>
                    <th className="py-2 pr-3">{lang === 'hi' ? 'LSA सर्किल' : 'LSA Circle'}</th>
                    <th className="py-2 pr-3 text-right">{lang === 'hi' ? 'अनुरोध' : 'Requests'}</th>
                    <th className="py-2 pr-3 text-right">{lang === 'hi' ? 'हल' : 'Resolved'}</th>
                    <th className="py-2 text-right">{lang === 'hi' ? 'डिस्कनेक्ट' : 'Disconnected'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF2F8]">
                  {LSA_CONNECTION_STATS.map((row) => (
                    <tr key={row.lsa} className="hover:bg-[#F4F7FC]">
                      <td className="py-2.5 pr-3 font-bold text-[#0B1F4D]">{row.lsa}</td>
                      <td className="py-2.5 pr-3 text-right font-mono-tech">{row.requests.toLocaleString('en-IN')}</td>
                      <td className="py-2.5 pr-3 text-right font-mono-tech text-[#15803D]">{row.resolved.toLocaleString('en-IN')}</td>
                      <td className="py-2.5 text-right font-mono-tech text-[#B91C1C]">{row.disconnected.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE APP SECTION */}
      <section id="mobile-app" className="scroll-mt-28 py-16 sm:py-20 bg-[#0B1F4D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="p-6 rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm">
              <img
                src="/images/official/ss-phone.png"
                alt="Official Sanchar Saathi Mobile App Preview"
                className="w-56 sm:w-64 h-auto mx-auto drop-shadow-2xl"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#F59E0B]">
                {t.app.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold mt-1">{t.app.title}</h2>
              <p className="text-slate-200 mt-2 max-w-xl text-sm sm:text-base">{t.app.subtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => onExternalLink('https://play.google.com/store/apps/details?id=com.dot.app.sancharsaathi')}
                className="p-4 rounded-2xl bg-white text-[#0B1F4D] hover:bg-[#FEF3C7] transition-colors text-left flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-[11px] font-bold text-[#475569]">{t.app.getPlay}</div>
                  <div className="text-lg font-extrabold">Google Play</div>
                  <div className="text-xs font-extrabold text-[#15803D]">
                    {PORTAL_META.playStoreDownloads} {t.app.downloads}
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-[#1457D9]" />
              </button>

              <button
                type="button"
                onClick={() => onExternalLink('https://apps.apple.com/in/app/sanchar-saathi/id6739700695')}
                className="p-4 rounded-2xl bg-white text-[#0B1F4D] hover:bg-[#FEF3C7] transition-colors text-left flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-[11px] font-bold text-[#475569]">{t.app.getApple}</div>
                  <div className="text-lg font-extrabold">App Store</div>
                  <div className="text-xs font-extrabold text-[#15803D]">
                    {PORTAL_META.appStoreDownloads} {t.app.downloads}
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-[#1457D9]" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {APP_CIRCLE_STATS.slice(0, 4).map((c) => (
                <div key={c.circle} className="p-3 rounded-xl bg-white/10 border border-white/15">
                  <div className="text-[11px] text-slate-300 truncate">{c.circle}</div>
                  <div className="font-mono-tech font-bold text-sm text-[#F59E0B]">{c.installs}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* "KEEP YOURSELF AWARE" — 17 GUIDES IN LARGE GLASSMORPHISM CONTAINER WITH STAGGER */}
      <section
        id="awareness"
        className="scroll-mt-28 py-16 sm:py-20 bg-gradient-to-br from-[#E8F0FE] via-[#F4F7FC] to-[#FEF9E7] border-t border-[#D4DEED]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#1457D9]">
              {t.awareness.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1F4D] mt-1">
              {t.awareness.title}
            </h2>
            <p className="text-sm text-[#475569] mt-1">{t.awareness.subtitle}</p>
          </div>

          <div className="ss-glass rounded-3xl p-4 sm:p-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4">
              {AWARENESS_ITEMS.map((item, idx) => {
                const loc = lang === 'hi' ? AWARENESS_HI[item.id] : null;
                const title = loc?.title ?? item.title;
                const tag = loc?.tag ?? item.tag;
                const tip = loc?.tip ?? item.tip;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedAware(item)}
                    initial={liteMode ? false : { opacity: 0, y: 24, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.32, delay: liteMode ? 0 : idx * 0.035 }}
                    className="bg-white/95 rounded-2xl border border-[#D4DEED] hover:border-[#1457D9] p-4 text-left shadow-sm hover:shadow-lg transition-all flex flex-col gap-2.5 group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <img
                        src={item.image}
                        alt={title}
                        className="w-11 h-11 rounded-xl object-contain bg-[#F4F7FC] border border-[#D4DEED] p-1"
                      />
                      <span
                        className="text-[10px] font-extrabold px-2 py-0.5 rounded-full text-white"
                        style={{ backgroundColor: item.color }}
                      >
                        {tag}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-sm text-[#0B1F4D] group-hover:text-[#1457D9] leading-snug">
                      {title}
                    </h3>
                    <p className="text-xs text-[#475569] line-clamp-2">{tip}</p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* WHATSAPP-STYLE FAQS */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#D4DEED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <WhatsAppFaq lang={lang} />
        </div>
      </section>

      {/* AUTO PAGE-TURNING IMAGE GALLERY & DUAL-ROW ZIG-ZAG PARTNER MARQUEE */}
      <section id="gallery-footer" className="scroll-mt-28 py-16 bg-[#F4F7FC] border-t border-[#D4DEED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          {/* Dynamic Image Gallery */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#1457D9]">
                  {t.gallery.eyebrow}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F4D]">
                  {t.gallery.title}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGalleryPaused((p) => !p)}
                  className="ss-touch-target px-3.5 rounded-xl bg-white border border-[#D4DEED] text-xs font-extrabold text-[#0B1F4D] flex items-center gap-1.5"
                >
                  {galleryPaused ? <Play className="w-3.5 h-3.5 text-[#15803D]" /> : <Pause className="w-3.5 h-3.5 text-[#1457D9]" />}
                  {galleryPaused ? t.gallery.play : t.gallery.pause}
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryIdx((i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)}
                  className="ss-touch-target w-10 rounded-xl bg-white border border-[#D4DEED] hover:bg-[#0B1F4D] hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Previous gallery photo"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryIdx((i) => (i + 1) % GALLERY_ITEMS.length)}
                  className="ss-touch-target w-10 rounded-xl bg-white border border-[#D4DEED] hover:bg-[#0B1F4D] hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Next gallery photo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div
              className="grid md:grid-cols-12 gap-4 items-center"
              onMouseEnter={() => setGalleryPaused(true)}
              onMouseLeave={() => setGalleryPaused(false)}
            >
              {/* Featured Auto-Turning Slide */}
              <div className="md:col-span-8 ss-card overflow-hidden relative bg-[#071533]">
                <img
                  key={GALLERY_ITEMS[galleryIdx].id}
                  src={GALLERY_ITEMS[galleryIdx].image}
                  alt={GALLERY_ITEMS[galleryIdx].caption}
                  className="w-full h-[260px] sm:h-[360px] object-cover transition-all duration-700"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#071533]/90 to-transparent p-4 sm:p-5 text-white flex items-end justify-between gap-3">
                  <p className="text-sm sm:text-base font-bold">{GALLERY_ITEMS[galleryIdx].caption}</p>
                  <span className="font-mono-tech text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#F59E0B] text-[#0B1F4D] shrink-0">
                    {galleryIdx + 1} / {GALLERY_ITEMS.length}
                  </span>
                </div>
              </div>

              {/* Quick Thumbnails */}
              <div className="md:col-span-4 grid grid-cols-3 md:grid-cols-2 gap-2.5">
                {GALLERY_ITEMS.map((g, i) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGalleryIdx(i)}
                    className={`rounded-xl overflow-hidden border-2 transition-all ${
                      i === galleryIdx ? 'border-[#1457D9] scale-[1.03] shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={g.image} alt={g.caption} className="w-full h-20 sm:h-24 object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dual-Row Zig-Zag Floating Partner Marquee */}
          <div id="partners" className="scroll-mt-28 space-y-5">
            <div className="text-center">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#1457D9]">
                {t.partners.eyebrow}
              </span>
              <h3 className="text-2xl font-extrabold text-[#0B1F4D] mt-1">{t.partners.title}</h3>
            </div>

            <div className="ss-marquee-wrap overflow-hidden space-y-4 py-2">
              {/* Row 1 (Leftward) */}
              <div className="ss-marquee-track gap-4">
                {[...row1Logos, ...row1Logos, ...row1Logos].map((item, idx) => (
                  <button
                    key={`r1-${idx}`}
                    type="button"
                    onClick={() => onExternalLink(item.url)}
                    className="mx-2 bg-white rounded-2xl border border-[#D4DEED] px-5 py-3.5 flex items-center gap-3 hover:border-[#1457D9] hover:shadow-md transition-all shrink-0"
                    title={item.full}
                  >
                    <img src={item.logo} alt={item.full} className="h-9 w-auto object-contain" />
                    <span className="text-xs font-extrabold text-[#0B1F4D] whitespace-nowrap">{item.name}</span>
                  </button>
                ))}
              </div>

              {/* Row 2 (Rightward + Zig-Zag Staggered Offset) */}
              <div className="ss-marquee-track-reverse gap-4 pl-16">
                {[...row2Logos, ...row2Logos, ...row2Logos].map((item, idx) => (
                  <button
                    key={`r2-${idx}`}
                    type="button"
                    onClick={() => onExternalLink(item.url)}
                    className="mx-2 bg-white rounded-2xl border border-[#D4DEED] px-5 py-3.5 flex items-center gap-3 hover:border-[#1457D9] hover:shadow-md transition-all shrink-0"
                    title={item.full}
                  >
                    <img src={item.logo} alt={item.full} className="h-9 w-auto object-contain" />
                    <span className="text-xs font-extrabold text-[#0B1F4D] whitespace-nowrap">{item.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICIAL AUTHORITATIVE FOOTER */}
      <footer className="bg-[#0B1F4D] text-white pt-14 pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-3">
              <h4 className="font-extrabold text-sm uppercase tracking-wider text-[#F59E0B]">
                {t.footer.linksTitle}
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
                {FOOTER_LINKS.map((link) => (
                  <button
                    key={link}
                    type="button"
                    onClick={() => onNavigate('hero')}
                    className="text-left text-slate-200 hover:text-[#F59E0B] transition-colors"
                  >
                    › {link}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-extrabold text-sm uppercase tracking-wider text-[#F59E0B]">
                {t.footer.helpdeskTitle}
              </h4>
              <div className="space-y-2 text-sm text-slate-200">
                <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#F59E0B]" /> {PORTAL_META.helpdeskEmail}</div>
                <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#F59E0B]" /> {PORTAL_META.helpdeskPhone}</div>
                <div className="flex items-start gap-2"><Clock className="w-4 h-4 text-[#F59E0B] shrink-0 mt-1" /> {PORTAL_META.helpdeskHours}</div>
              </div>
              <div className="pt-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  {t.footer.followTitle}
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  {['Facebook', 'X (Twitter)', 'YouTube', 'Instagram'].map((soc) => (
                    <button
                      key={soc}
                      type="button"
                      onClick={() => onExternalLink('https://dot.gov.in')}
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#F59E0B] hover:text-[#0B1F4D] transition-colors"
                    >
                      {soc}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/15 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-slate-300">
            <div className="flex items-center gap-4">
              <img src="/images/official/logo-cdot.jpg" alt="C-DOT Logo" className="h-12 rounded-lg bg-white p-1" />
              <div className="space-y-1">
                <p>{t.footer.ownership}</p>
                <p>{t.footer.credit}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <div className="font-bold text-white">{t.footer.visitors}: {PORTAL_META.visitorCount}</div>
                <div>{t.footer.updated}: {PORTAL_META.lastUpdated}</div>
              </div>
              <img src="/images/official/safe-to-host.png" alt="Safe to Host Security Certificate" className="h-12 w-auto rounded bg-white p-1" />
            </div>
          </div>

          <div className="text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#4ADE80]" />
            {t.footer.disclaimer}
          </div>
        </div>
      </footer>

      {/* Awareness Detail Modal */}
      {selectedAware && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-[#071533]/70 backdrop-blur-sm" onClick={() => setSelectedAware(null)} />
          <div className="relative z-10 w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-[#D4DEED] space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img src={selectedAware.image} alt={selectedAware.title} className="w-14 h-14 rounded-2xl object-contain border border-[#D4DEED] p-1" />
                <div>
                  <span className="text-[11px] font-extrabold text-white px-2 py-0.5 rounded-full" style={{ backgroundColor: selectedAware.color }}>
                    {(lang === 'hi' ? AWARENESS_HI[selectedAware.id]?.tag : null) ?? selectedAware.tag}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0B1F4D] mt-1">
                    {(lang === 'hi' ? AWARENESS_HI[selectedAware.id]?.title : null) ?? selectedAware.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAware(null)}
                className="p-2 rounded-xl hover:bg-[#EDF2F8]"
                aria-label="Close guide"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#334155] leading-relaxed">
              {(lang === 'hi' ? AWARENESS_HI[selectedAware.id]?.tip : null) ?? selectedAware.tip}
            </p>
            <div className="p-3 rounded-xl bg-[#FEE2E2] text-[#991B1B] text-xs font-bold">
              {t.awareness.emergency}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
