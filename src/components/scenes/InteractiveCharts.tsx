import React, { useEffect, useRef, useState } from 'react';
import { TrendingUp, ShieldCheck, Smartphone, Users, Activity } from 'lucide-react';
import { TREND_SERIES } from '../../data/sancharData';
import { Lang, UI_TEXT } from '../../data/i18n';

const INDIA_NODES = [
  { id: 'delhi', name: 'Delhi NCR', nameHi: 'दिल्ली NCR', x: 162, y: 112, stat: '7.85L Blocked · 30.9% Rec.' },
  { id: 'up', name: 'Uttar Pradesh', nameHi: 'उत्तर प्रदेश', x: 196, y: 136, stat: '9.42L Blocked · 29.5% Rec.' },
  { id: 'raj', name: 'Rajasthan', nameHi: 'राजस्थान', x: 122, y: 145, stat: '3.41L Blocked · 30.2% Rec.' },
  { id: 'guj', name: 'Gujarat', nameHi: 'गुजरात', x: 102, y: 196, stat: '4.12L Blocked · 34.4% Rec.' },
  { id: 'mh', name: 'Maharashtra', nameHi: 'महाराष्ट्र', x: 152, y: 238, stat: '10.84L Blocked · 30.6% Rec.' },
  { id: 'wb', name: 'West Bengal', nameHi: 'पश्चिम बंगाल', x: 264, y: 186, stat: '3.89L Blocked · 29.8% Rec.' },
  { id: 'ne', name: 'Assam & NE', nameHi: 'असम व पूर्वोत्तर', x: 318, y: 152, stat: '19.8L SIM Audits · Limit 6' },
  { id: 'tg', name: 'Telangana', nameHi: 'तेलंगाना', x: 186, y: 264, stat: '4.98L Blocked · 40.0% Rec.' },
  { id: 'ka', name: 'Karnataka', nameHi: 'कर्नाटक', x: 156, y: 298, stat: '6.91L Blocked · 35.1% Rec.' },
  { id: 'tn', name: 'Tamil Nadu', nameHi: 'तमिलनाडु', x: 184, y: 334, stat: '5.23L Blocked · 34.4% Rec.' },
  { id: 'kl', name: 'Kerala', nameHi: 'केरल', x: 154, y: 344, stat: '1.94L Blocked · 42.7% Rec.' },
];

export const VisitorCounterAndMap: React.FC<{ lang: Lang }> = ({ lang }) => {
  const t = UI_TEXT[lang].stats;
  const target = 336495341;
  const [count, setCount] = useState(310000000);
  const [settled, setSettled] = useState(false);
  const [selectedNode, setSelectedNode] = useState(INDIA_NODES[4]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          const startTime = performance.now();
          const duration = 1350;
          const tick = (now: number) => {
            const p = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(310000000 + (target - 310000000) * eased));
            if (p < 1) requestAnimationFrame(tick);
            else setSettled(true);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="rounded-2xl border border-[#1E3A8A] shadow-xl p-6 sm:p-8 bg-gradient-to-br from-[#0B1F4D] via-[#0E2966] to-[#071533] text-white grid lg:grid-cols-12 gap-8 items-center">
      {/* Left: Fast Animated Count-Up Visitor Counter */}
      <div className="lg:col-span-6 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-extrabold text-[#FDE68A]">
          <Activity className="w-3.5 h-3.5 text-[#4ADE80]" />
          {t.livePulseLabel}
        </div>
        <div className="text-sm font-bold text-slate-300 uppercase tracking-wider">
          {t.totalVisitorsLabel}
        </div>
        <div
          className={`font-mono-tech text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#F59E0B] tracking-tight transition-transform duration-300 ${
            settled ? 'scale-[1.03]' : 'scale-100'
          }`}
        >
          {count.toLocaleString('en-IN')}
        </div>

        {/* Selected Region Callout */}
        <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-1 max-w-md">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#93C5FD]">
            {lang === 'hi' ? selectedNode.nameHi : selectedNode.name}
          </div>
          <div className="font-mono-tech text-sm sm:text-base font-bold text-white">
            {selectedNode.stat}
          </div>
          <div className="text-[11px] text-slate-300">{t.mapHint}</div>
        </div>
      </div>

      {/* Right: Interactive Pulsing India Network Map */}
      <div className="lg:col-span-6 flex items-center justify-center">
        <svg viewBox="0 0 380 400" className="w-full max-w-[340px] h-auto" role="img" aria-label="Interactive India citizen safety usage map">
          {/* Stylized India Silhouette */}
          <path
            d="M148 24 L178 36 L192 64 L222 86 L208 118 L242 138 L278 134 L334 128 L342 162 L308 182 L286 168 L274 206 L248 232 L222 256 L206 306 L184 366 L160 374 L142 326 L124 278 L112 232 L78 216 L76 184 L106 164 L112 128 L130 96 L138 56 Z"
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(147,197,253,0.45)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Connecting Mesh Lines */}
          {INDIA_NODES.slice(0, -1).map((n, idx) => {
            const next = INDIA_NODES[idx + 1];
            return (
              <line
                key={n.id}
                x1={n.x}
                y1={n.y}
                x2={next.x}
                y2={next.y}
                stroke="rgba(245,158,11,0.22)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
            );
          })}

          {/* Glowing Pulsing Regional Nodes */}
          {INDIA_NODES.map((node, i) => {
            const active = selectedNode.id === node.id;
            return (
              <g
                key={node.id}
                onClick={() => setSelectedNode(node)}
                onMouseEnter={() => setSelectedNode(node)}
                className="cursor-pointer"
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={active ? 10 : 7}
                  fill={active ? '#F59E0B' : '#38BDF8'}
                  opacity="0.35"
                  className="ss-pulse-ring"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={active ? 6.5 : 4.5}
                  fill={active ? '#F59E0B' : '#60A5FA'}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export const InteractiveTrendChart: React.FC<{ lang: Lang }> = ({ lang }) => {
  const t = UI_TEXT[lang].stats;
  const [statTab, setStatTab] = useState<'current' | 'trend' | 'daily'>('current');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const bars =
    statTab === 'current'
      ? TREND_SERIES.current
      : statTab === 'trend'
      ? TREND_SERIES.trend
      : TREND_SERIES.daily;
  const labels = statTab === 'daily' ? TREND_SERIES.dailyLabels : TREND_SERIES.labels;

  // Build SVG trend line points
  const width = 560;
  const height = 160;
  const padX = 28;
  const pts = bars.map((val, i) => {
    const x = padX + (i * (width - padX * 2)) / (bars.length - 1);
    const y = height - 18 - (val / 100) * (height - 42);
    return { x, y, val, label: labels[i] };
  });
  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${pts[pts.length - 1].x} ${height - 18} L ${pts[0].x} ${height - 18} Z`;

  return (
    <div className="space-y-6">
      {/* Animated KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: lang === 'hi' ? 'चक्षु कार्रवाई' : 'Chakshu Actions', val: '63.07L', icon: ShieldCheck, color: '#B91C1C' },
          { label: lang === 'hi' ? 'ब्लॉक हैंडसेट' : 'Handsets Blocked', val: '66.78L', icon: Smartphone, color: '#1457D9' },
          { label: lang === 'hi' ? 'ट्रेस किए गए फ़ोन' : 'Handsets Traced', val: '41.06L', icon: TrendingUp, color: '#15803D' },
          { label: lang === 'hi' ? 'सिम अनुरोध हल' : 'SIM Requests Resolved', val: '445.62L', icon: Users, color: '#0B1F4D' },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="ss-card p-4 sm:p-5 flex items-center gap-3.5 hover:-translate-y-0.5">
              <div
                className="w-11 h-11 rounded-2xl text-white flex items-center justify-center shrink-0"
                style={{ backgroundColor: kpi.color }}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-mono-tech text-xl sm:text-2xl font-extrabold text-[#0B1F4D]">{kpi.val}</div>
                <div className="text-[11px] font-bold text-[#475569] leading-tight">{kpi.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Trend Chart Card */}
      <div className="ss-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-extrabold text-[#0B1F4D]">
              {lang === 'hi' ? 'नागरिक समाधान सूचकांक' : 'Citizen Resolution Efficiency Index'}
            </div>
            <div className="text-xs text-[#475569]">
              {hoverIdx !== null
                ? `${pts[hoverIdx].label}: ${pts[hoverIdx].val}% index`
                : lang === 'hi'
                ? 'विवरण देखने के लिए किसी बिंदु पर होवर करें'
                : 'Hover any point to inspect exact trend value'}
            </div>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-[#F4F7FC] border border-[#D4DEED]">
            {(['current', 'trend', 'daily'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors ${
                  statTab === tab ? 'bg-[#0B1F4D] text-white' : 'text-[#475569] hover:text-[#0B1F4D]'
                }`}
              >
                {tab === 'current' ? t.tabCurrent : tab === 'trend' ? t.tabTrend : t.tabDaily}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[440px] h-auto">
            <defs>
              <linearGradient id="ssAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1457D9" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#1457D9" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            {/* Grid lines */}
            {[25, 50, 75, 100].map((v) => {
              const y = height - 18 - (v / 100) * (height - 42);
              return (
                <line key={v} x1={padX} y1={y} x2={width - padX} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
              );
            })}
            {/* Area + Line */}
            <path d={areaPath} fill="url(#ssAreaGrad)" />
            <path d={linePath} fill="none" stroke="#1457D9" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

            {/* Interactive Nodes */}
            {pts.map((p, i) => {
              const active = hoverIdx === i;
              return (
                <g
                  key={p.label}
                  onMouseEnter={() => setHoverIdx(i)}
                  onMouseLeave={() => setHoverIdx(null)}
                  className="cursor-pointer"
                >
                  <circle cx={p.x} cy={p.y} r={active ? 8 : 5} fill={active ? '#F59E0B' : '#FFFFFF'} stroke="#1457D9" strokeWidth="3" />
                  <text x={p.x} y={height - 2} textAnchor="middle" className="fill-[#475569] text-[11px] font-bold">
                    {p.label}
                  </text>
                  {active && (
                    <g>
                      <rect x={p.x - 24} y={p.y - 30} width="48" height="20" rx="6" fill="#0B1F4D" />
                      <text x={p.x} y={p.y - 16} textAnchor="middle" className="fill-white text-[11px] font-bold">
                        {p.val}%
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};
