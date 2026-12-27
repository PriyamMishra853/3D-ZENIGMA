import React, { useState } from 'react';
import {
  ChevronDown,
  PlayCircle,
  Grid,
  Orbit,
  Mail,
  Phone,
  Clock,
  ShieldCheck,
  Search,
  ExternalLink,
  X,
} from 'lucide-react';
import {
  APP_CIRCLE_STATS,
  AWARENESS_ITEMS,
  FAQ_GROUPS,
  FOOTER_LINKS,
  GALLERY_ITEMS,
  LSA_CONNECTION_STATS,
  PORTAL_META,
  STATE_CEIR_STATS,
  TREND_SERIES,
  USEFUL_LOGOS,
  VIDEOS,
} from '../../data/sancharData';

interface Props {
  onExternalLink: (url: string) => void;
  onOpenVideo: (title: string) => void;
  onNavigate: (id: string) => void;
}

export const ImpactAndSupport: React.FC<Props> = ({ onExternalLink, onOpenVideo, onNavigate }) => {
  const [statTab, setStatTab] = useState<'current' | 'trend' | 'daily'>('current');
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaqGroup, setOpenFaqGroup] = useState<string>(FAQ_GROUPS[0].id);
  const [selectedAware, setSelectedAware] = useState<(typeof AWARENESS_ITEMS)[0] | null>(null);
  const [galleryMode, setGalleryMode] = useState<'grid' | 'ring'>('grid');

  const bars = statTab === 'current' ? TREND_SERIES.current : statTab === 'trend' ? TREND_SERIES.trend : TREND_SERIES.daily;
  const barLabels = statTab === 'daily' ? TREND_SERIES.dailyLabels : TREND_SERIES.labels;

  const filteredFaqGroups = FAQ_GROUPS.map((g) => ({
    ...g,
    items: g.items.filter(
      (i) =>
        !faqQuery.trim() ||
        i.q.toLowerCase().includes(faqQuery.toLowerCase()) ||
        i.a.toLowerCase().includes(faqQuery.toLowerCase()) ||
        g.title.toLowerCase().includes(faqQuery.toLowerCase())
    ),
  })).filter((g) => g.items.length > 0);

  return (
    <>
      {/* SCENE 13: IMPACT STATISTICS */}
      <section id="impact" className="py-20 bg-white border-t border-[#D8E0EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#F59E0B]">
                Scene 13 · 08:45 PM · National Impact Across India
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F4D] mt-1">
                Live Portal Statistics & Trends
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-2xl bg-[#F7F9FC] border border-[#D8E0EE]">
              {(['current', 'trend', 'daily'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setStatTab(t)}
                  className={`ss-touch-target px-4 rounded-xl text-xs sm:text-sm font-bold capitalize transition-colors ${
                    statTab === t ? 'bg-[#0B1F4D] text-white' : 'text-[#475569] hover:text-[#0B1F4D]'
                  }`}
                >
                  {t === 'daily' ? 'Daily Trend' : t}
                </button>
              ))}
            </div>
          </div>

          {/* Simple Responsive Bar Chart */}
          <div className="ss-card p-6 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-[#475569]">
              <span>Relative Citizen Resolution Index ({statTab.toUpperCase()})</span>
              <span className="text-[#15803D]">Updated: {PORTAL_META.lastUpdated}</span>
            </div>
            <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-44 pt-4">
              {bars.map((val, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[11px] font-mono-tech font-bold text-[#0B1F4D]">{val}</span>
                  <div
                    className="w-full rounded-t-xl transition-all duration-500"
                    style={{
                      height: `${val}%`,
                      background: idx === bars.length - 1 ? '#F59E0B' : '#1457D9',
                    }}
                  />
                  <span className="text-[11px] font-bold text-[#475569]">{barLabels[idx]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tables */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="ss-card p-5 overflow-x-auto">
              <h3 className="text-lg font-extrabold text-[#0B1F4D] mb-3">
                CEIR — Handsets Blocked, Traced & Recovered (State / UT)
              </h3>
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="text-[11px] uppercase text-[#64748B] border-b border-[#D8E0EE]">
                  <tr>
                    <th className="py-2 pr-3">State / UT</th>
                    <th className="py-2 pr-3 text-right">Blocked</th>
                    <th className="py-2 pr-3 text-right">Traced</th>
                    <th className="py-2 text-right">Recovery %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF2F8]">
                  {STATE_CEIR_STATS.map((row) => (
                    <tr key={row.state} className="hover:bg-[#F7F9FC]">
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
              <h3 className="text-lg font-extrabold text-[#0B1F4D] mb-3">
                TAFCOP — Requests & Disconnections by LSA
              </h3>
              <table className="w-full text-xs sm:text-sm text-left">
                <thead className="text-[11px] uppercase text-[#64748B] border-b border-[#D8E0EE]">
                  <tr>
                    <th className="py-2 pr-3">LSA Circle</th>
                    <th className="py-2 pr-3 text-right">Requests</th>
                    <th className="py-2 pr-3 text-right">Resolved</th>
                    <th className="py-2 text-right">Disconnected</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF2F8]">
                  {LSA_CONNECTION_STATS.map((row) => (
                    <tr key={row.lsa} className="hover:bg-[#F7F9FC]">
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

      {/* SCENE 14: MOBILE APP */}
      <section id="mobile-app" className="py-20 bg-[#0B1F4D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative p-6 rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm">
              <img
                src="/images/official/ss-phone.png"
                alt="Official Sanchar Saathi Mobile App Preview"
                className="w-60 sm:w-72 h-auto mx-auto drop-shadow-2xl"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#F59E0B]">
                Scene 14 · 09:15 PM · The Phone Comes Home
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
                Sanchar Saathi Mobile App
              </h2>
              <p className="text-slate-200 mt-2 max-w-xl">
                Report suspected fraud directly from call logs, check IMEI by scanning the barcode, and manage every SIM on your phone in 24 Indian languages.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => onExternalLink('https://play.google.com/store/apps/details?id=com.dot.app.sancharsaathi')}
                className="p-4 rounded-2xl bg-white text-[#0B1F4D] hover:bg-[#FEF3C7] transition-colors text-left flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-bold text-[#475569]">GET IT ON</div>
                  <div className="text-lg font-extrabold">Google Play</div>
                  <div className="text-xs font-extrabold text-[#15803D]">{PORTAL_META.playStoreDownloads} Downloads</div>
                </div>
                <ExternalLink className="w-5 h-5 text-[#1457D9]" />
              </button>

              <button
                type="button"
                onClick={() => onExternalLink('https://apps.apple.com/in/app/sanchar-saathi/id6739700695')}
                className="p-4 rounded-2xl bg-white text-[#0B1F4D] hover:bg-[#FEF3C7] transition-colors text-left flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-bold text-[#475569]">DOWNLOAD ON THE</div>
                  <div className="text-lg font-extrabold">App Store</div>
                  <div className="text-xs font-extrabold text-[#15803D]">{PORTAL_META.appStoreDownloads} Downloads</div>
                </div>
                <ExternalLink className="w-5 h-5 text-[#1457D9]" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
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

      {/* SCENE 15: KEEP YOURSELF AWARE (ALL 16+ ITEMS) */}
      <section id="awareness" className="py-20 bg-[#F7F9FC] border-t border-[#D8E0EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#1457D9]">
              Scene 15 · 09:45 PM · Evening Family Talk
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F4D] mt-1">
              Keep Yourself Aware — All {AWARENESS_ITEMS.length} Guides
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Click any card to read plain-language safety tips (includes English & Hindi Tales of Sanchar Sakhi).
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {AWARENESS_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedAware(item)}
                className="ss-card p-5 text-left hover:-translate-y-1 transition-all flex flex-col gap-3 group"
              >
                <div className="flex items-center justify-between gap-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-12 h-12 rounded-xl object-contain bg-[#F7F9FC] border border-[#D8E0EE] p-1"
                  />
                  <span
                    className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-extrabold text-base text-[#0B1F4D] group-hover:text-[#1457D9] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#475569] line-clamp-2">{item.tip}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SCENE 16: ABOUT, VIDEOS & FAQs */}
      <section id="about-faq" className="py-20 bg-white border-t border-[#D8E0EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          {/* About Banner */}
          <div className="ss-card p-6 sm:p-8 bg-[#0B1F4D] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#F59E0B]">
                Scene 16 · 10:15 PM · About Sanchar Saathi
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Citizen-Centric Digital Safety Initiative of DoT
              </h2>
              <p className="text-sm text-slate-200">
                Sanchar Saathi is a citizen centric initiative of Department of Telecommunications (DoT) to empower mobile subscribers, strengthen their security and increase awareness about citizen centric initiatives of the Government.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/10 border border-white/15 shrink-0 text-center">
              <div className="text-[11px] uppercase tracking-wider text-slate-300 font-bold">Total Visitors</div>
              <div className="font-mono-tech text-2xl sm:text-3xl font-extrabold text-[#F59E0B]">
                {PORTAL_META.visitorCount}
              </div>
            </div>
          </div>

          {/* 9 Walkthrough Videos */}
          <div className="space-y-4">
            <h3 className="text-2xl font-extrabold text-[#0B1F4D]">Walkthrough Video Guides (All 9)</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {VIDEOS.map((vid) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => onOpenVideo(vid.title)}
                  className="ss-card p-4 text-left flex items-start gap-3 hover:border-[#1457D9] group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EBF2FF] text-[#1457D9] flex items-center justify-center shrink-0 group-hover:bg-[#1457D9] group-hover:text-white transition-colors">
                    <PlayCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-[#1457D9]">{vid.category} · {vid.duration}</div>
                    <div className="font-bold text-sm text-[#0B1F4D] leading-snug">{vid.title}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Searchable FAQ Groups */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-2xl font-extrabold text-[#0B1F4D]">Frequently Asked Questions (All 9 Groups)</h3>
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={faqQuery}
                  onChange={(e) => setFaqQuery(e.target.value)}
                  placeholder="Filter FAQs..."
                  className="w-full ss-touch-target pl-10 pr-4 rounded-xl border border-[#D8E0EE] bg-[#F7F9FC] text-sm focus:border-[#1457D9]"
                />
              </div>
            </div>

            <div className="space-y-3">
              {filteredFaqGroups.map((group) => {
                const isOpen = openFaqGroup === group.id || faqQuery.trim().length > 0;
                return (
                  <div key={group.id} className="ss-card overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaqGroup(isOpen ? '' : group.id)}
                      className="w-full p-5 flex items-center justify-between gap-4 text-left hover:bg-[#F7F9FC]"
                      aria-expanded={isOpen}
                    >
                      <span className="font-extrabold text-[#0B1F4D]">{group.title}</span>
                      <ChevronDown className={`w-5 h-5 text-[#1457D9] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 space-y-4 border-t border-[#EDF2F8] pt-4">
                        {group.items.map((item, idx) => (
                          <div key={idx}>
                            <div className="font-bold text-sm text-[#0B1F4D]">{item.q}</div>
                            <p className="text-sm text-[#475569] mt-1">{item.a}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SCENE 17: GALLERY, USEFUL LOGOS & FOOTER */}
      <section id="gallery-footer" className="py-16 bg-[#F7F9FC] border-t border-[#D8E0EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Gallery */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#1457D9]">
                  Scene 17 · Image Gallery · Real Recoveries
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F4D]">
                  Recovered Phones & Citizen Outreach
                </h2>
              </div>
              <div className="inline-flex p-1 rounded-xl bg-white border border-[#D8E0EE]">
                <button
                  type="button"
                  onClick={() => setGalleryMode('grid')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
                    galleryMode === 'grid' ? 'bg-[#0B1F4D] text-white' : 'text-[#475569]'
                  }`}
                >
                  <Grid className="w-4 h-4" /> Grid
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryMode('ring')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
                    galleryMode === 'ring' ? 'bg-[#0B1F4D] text-white' : 'text-[#475569]'
                  }`}
                >
                  <Orbit className="w-4 h-4" /> Strip
                </button>
              </div>
            </div>

            <div className={galleryMode === 'grid' ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-4' : 'flex overflow-x-auto gap-4 pb-4'}>
              {GALLERY_ITEMS.map((g) => (
                <figure key={g.id} className={`ss-card overflow-hidden ${galleryMode === 'ring' ? 'min-w-[300px] shrink-0' : ''}`}>
                  <img src={g.image} alt={g.caption} className="w-full h-48 object-cover" />
                  <figcaption className="p-3.5 text-xs font-bold text-[#0B1F4D]">{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* All 11 Official Partner Logos */}
          <div className="space-y-4">
            <h3 className="text-lg font-extrabold text-[#0B1F4D] text-center">
              Useful Government & Telecom Partner Links (All 11)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {USEFUL_LOGOS.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => onExternalLink(item.url)}
                  className="bg-white rounded-2xl border border-[#D8E0EE] p-3 flex flex-col items-center justify-center gap-2 hover:border-[#1457D9] hover:shadow-md transition-all"
                  title={item.full}
                >
                  <img src={item.logo} alt={item.full} className="h-10 w-auto object-contain" />
                  <span className="text-[11px] font-bold text-[#0B1F4D] text-center leading-tight">{item.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FULL OFFICIAL FOOTER */}
      <footer className="bg-[#0B1F4D] text-white pt-14 pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-3">
              <h4 className="font-extrabold text-sm uppercase tracking-wider text-[#F59E0B]">Useful Links</h4>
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
              <h4 className="font-extrabold text-sm uppercase tracking-wider text-[#F59E0B]">Sanchar Saathi Helpdesk</h4>
              <div className="space-y-2 text-sm text-slate-200">
                <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#F59E0B]" /> {PORTAL_META.helpdeskEmail}</div>
                <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#F59E0B]" /> {PORTAL_META.helpdeskPhone}</div>
                <div className="flex items-start gap-2"><Clock className="w-4 h-4 text-[#F59E0B] shrink-0 mt-1" /> {PORTAL_META.helpdeskHours}</div>
              </div>
              <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold">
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

          <div className="border-t border-white/15 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-slate-300">
            <div className="flex items-center gap-4">
              <img src="/images/official/logo-cdot.jpg" alt="C-DOT Logo" className="h-12 rounded-lg bg-white p-1" />
              <div className="space-y-1">
                <p>The website belongs to {PORTAL_META.department}, {PORTAL_META.ministry}.</p>
                <p>Designed, Developed and Hosted by Centre for Development of Telematics (C-DOT). Best viewed in Chrome 90+ and Firefox 90+.</p>
              </div>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <div className="font-bold text-white">Visitors: {PORTAL_META.visitorCount}</div>
                <div>Last Updated: {PORTAL_META.lastUpdated}</div>
              </div>
              <img src="/images/official/safe-to-host.png" alt="Safe to Host Security Certificate" className="h-12 w-auto rounded bg-white p-1" />
            </div>
          </div>
          <div className="text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#15803D]" />
            Redesign Concept Prototype — “One Phone, One Day” · Built for Zenigma, IIT Roorkee
          </div>
        </div>
      </footer>

      {/* Awareness Detail Modal */}
      {selectedAware && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-[#071533]/70 backdrop-blur-sm" onClick={() => setSelectedAware(null)} />
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-[#D8E0EE] space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img src={selectedAware.image} alt={selectedAware.title} className="w-14 h-14 rounded-2xl object-contain border border-[#D8E0EE] p-1" />
                <div>
                  <span className="text-[11px] font-extrabold text-white px-2 py-0.5 rounded-full" style={{ backgroundColor: selectedAware.color }}>
                    {selectedAware.tag}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0B1F4D] mt-1">{selectedAware.title}</h3>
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
            <p className="text-sm text-[#475569] leading-relaxed">{selectedAware.tip}</p>
            <div className="p-3 rounded-xl bg-[#FEE2E2] text-[#991B1B] text-xs font-bold">
              If money is lost, call 1930 immediately or visit cybercrime.gov.in.
            </div>
          </div>
        </div>
      )}
    </>
  );
};
