import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  Users,
  GitBranch,
  Layers,
  Columns2,
  Sparkles,
  Layout,
} from 'lucide-react';
import {
  AI_DISCLOSURE,
  AUDIT_ISSUES,
  BEFORE_AFTER_ITEMS,
  RESEARCH_PERSONAS,
  TEST_TASK_METRICS,
} from '../../data/deliverablesData';

type Tab = 'overview' | 'audit' | 'research' | 'ia-flow' | 'wireframes' | 'before-after' | 'ai';

export const DeliverablesModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const [tab, setTab] = useState<Tab>('before-after');

  if (!open) return null;

  const tabs: Array<{ id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'overview', label: 'Brief & Why', icon: Sparkles },
    { id: 'audit', label: 'UX Audit', icon: AlertTriangle },
    { id: 'research', label: 'Research', icon: Users },
    { id: 'ia-flow', label: 'IA & User Flow', icon: GitBranch },
    { id: 'wireframes', label: 'Wireframes', icon: Layout },
    { id: 'before-after', label: 'Before / After', icon: Columns2 },
    { id: 'ai', label: 'AI Disclosure', icon: Layers },
  ];

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center p-2 sm:p-6" role="dialog" aria-modal="true" aria-label="Zenigma Competition Deliverables">
      <div className="fixed inset-0 bg-[#071533]/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-6xl h-[92vh] bg-[#F7F9FC] rounded-3xl shadow-2xl border border-[#D8E0EE] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-[#0B1F4D] text-white flex items-center justify-between gap-4 shrink-0">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-[#F59E0B] font-bold">
              Zenigma · IIT Roorkee · Competition Deliverables Hub
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold">
              Sanchar Saathi — “One Phone, One Day” UX Case Study
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ss-touch-target w-11 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center"
            aria-label="Close case study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-4 py-2.5 bg-white border-b border-[#D8E0EE] flex items-center gap-1.5 overflow-x-auto shrink-0">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`ss-touch-target px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap transition-colors ${
                  tab === t.id
                    ? 'bg-[#1457D9] text-white'
                    : 'bg-[#F7F9FC] text-[#0B1F4D] hover:bg-[#E8EEF8]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {tab === 'overview' && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="ss-card p-6 space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#92400E]">
                  Website Selection & Justification
                </span>
                <h3 className="text-2xl font-extrabold text-[#0B1F4D]">Why Sanchar Saathi (sancharsaathi.gov.in)?</h3>
                <p className="text-sm text-[#475569]">
                  Used by over <strong>33.6 crore visitors</strong>, Sanchar Saathi is one of India’s most vital citizen-safety portals — protecting people from KYC fraud, lost stolen handsets, unauthorized SIMs, spoofed +91 international calls, and fake bank helplines.
                </p>
                <p className="text-sm text-[#475569]">
                  Yet its current homepage overwhelms first-time seniors and students with bureaucratic acronyms (CEIR, TAFCOP, UCC, RICWIN, KYM), buried actions below promotional banners, and a heavy cookie overlay.
                </p>
              </div>

              <div className="ss-card p-6 bg-[#0B1F4D] text-white space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#F59E0B]">
                  Design Concept: “One Phone, One Day”
                </span>
                <h3 className="text-2xl font-extrabold">Storytelling Without Sacrificing Speed</h3>
                <ul className="space-y-2 text-sm text-slate-200">
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" /> Sticky <strong>Quick Task Dock</strong> reaches every critical service in 1 tap.</li>
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" /> <strong>Simple Mode</strong> turns off 3D & motion automatically on reduced-motion devices.</li>
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" /> Every scene follows 4 repeatable beats: <em>Problem → Zoom → Proof → Action</em>.</li>
                  <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" /> <strong>Zero missing features:</strong> all 9 banners, 16+ awareness guides, 9 FAQ groups, 11 partner logos & footer links preserved.</li>
                </ul>
              </div>
            </div>
          )}

          {tab === 'audit' && (
            <div className="space-y-4">
              <div className="text-sm text-[#475569]">
                Evaluated against <strong>Nielsen’s 10 Usability Heuristics</strong> and <strong>WCAG 2.2 AA</strong> requirements.
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {AUDIT_ISSUES.map((issue) => (
                  <div key={issue.id} className="ss-card p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs font-bold text-[#1457D9]">{issue.id} · {issue.wcag}</span>
                      <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                        issue.severity === 'Critical' ? 'bg-[#FEE2E2] text-[#B91C1C]' : issue.severity === 'High' ? 'bg-[#FEF3C7] text-[#92400E]' : 'bg-[#DBEAFE] text-[#1457D9]'
                      }`}>
                        {issue.severity}
                      </span>
                    </div>
                    <h4 className="font-extrabold text-[#0B1F4D]">{issue.heuristic}</h4>
                    <p className="text-xs text-[#475569]"><strong>Problem:</strong> {issue.finding}</p>
                    <p className="text-xs text-[#15803D] font-semibold"><strong>Redesign Fix:</strong> {issue.fix}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'research' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                {RESEARCH_PERSONAS.map((p) => (
                  <div key={p.name} className="ss-card p-5 space-y-3">
                    <h4 className="text-lg font-extrabold text-[#0B1F4D]">{p.name}</h4>
                    <p className="text-xs text-[#475569]">{p.context}</p>
                    <div>
                      <div className="text-xs font-bold text-[#15803D] uppercase mb-1">Goals</div>
                      <ul className="text-xs space-y-1 list-disc pl-4 text-[#0B1F4D]">
                        {p.goals.map((g) => <li key={g}>{g}</li>)}
                      </ul>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#B91C1C] uppercase mb-1">Frustrations on Current Site</div>
                      <ul className="text-xs space-y-1 list-disc pl-4 text-[#475569]">
                        {p.painPoints.map((pp) => <li key={pp}>{pp}</li>)}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <div className="ss-card p-5 overflow-x-auto">
                <h4 className="font-extrabold text-[#0B1F4D] mb-3">Task Benchmark Targets (Test with 5–8 Users incl. 2 Seniors)</h4>
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase text-[#64748B] border-b border-[#D8E0EE]">
                    <tr>
                      <th className="py-2 pr-4">Core Citizen Task</th>
                      <th className="py-2 pr-4">Current Portal</th>
                      <th className="py-2 pr-4">Redesigned Goal</th>
                      <th className="py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {TEST_TASK_METRICS.map((m) => (
                      <tr key={m.task}>
                        <td className="py-3 pr-4 font-bold text-[#0B1F4D]">{m.task}</td>
                        <td className="py-3 pr-4 text-[#B91C1C]">{m.originalSec}</td>
                        <td className="py-3 pr-4 text-[#15803D] font-bold">{m.redesignedGoal}</td>
                        <td className="py-3 text-xs text-[#475569]">{m.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'ia-flow' && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="ss-card p-4 space-y-3">
                <h4 className="font-extrabold text-[#0B1F4D]">User Flow: Every Task Reachable From Frame 1</h4>
                <img
                  src="/images/original/user-flow-original.png"
                  alt="User flow diagram showing Quick Task dock, story scroll, 1930 safety fork, guided form and OTP"
                  className="w-full rounded-xl border border-[#D8E0EE]"
                />
                <p className="text-xs text-[#475569]">
                  Highlights the urgent red safety branch: if money is already lost, route immediately to <strong>Call 1930</strong> instead of filling a preventive report.
                </p>
              </div>
              <div className="ss-card p-4 space-y-3">
                <h4 className="font-extrabold text-[#0B1F4D]">Site Architecture: 4 Citizen Needs</h4>
                <img
                  src="/images/original/site-architecture-original.png"
                  alt="Site architecture diagram replacing 10 menu items with Report, Protect, Check, and Learn"
                  className="w-full rounded-xl border border-[#D8E0EE]"
                />
                <p className="text-xs text-[#475569]">
                  Transforms internal department silos into 4 plain-language pillars: <strong>Report · Protect · Check · Learn</strong>, with Search, Language, Accessibility, and Footer always available.
                </p>
              </div>
            </div>
          )}

          {tab === 'wireframes' && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="ss-card p-5 space-y-3">
                <h4 className="font-extrabold text-[#0B1F4D]">Desktop Service Scene (1440 × 1024)</h4>
                <pre className="p-4 rounded-2xl bg-[#0B1F4D] text-[#E2E8F0] font-mono-tech text-xs overflow-x-auto leading-relaxed">
{`+----------------------------------+
| Header: logo, search, A11y       |
+----------------+-----------------+
| Story line     |                 |
| Problem title  |  3D phone zoom  |
| 3 short steps  |  (sticky stage) |
| Proof number   |                 |
| [Do it] [Video]|                 |
+----------------+-----------------+
| Dock: Fraud Block Numbers IMEI   |
+----------------------------------+`}
                </pre>
              </div>
              <div className="ss-card p-5 space-y-3">
                <h4 className="font-extrabold text-[#0B1F4D]">Mobile Service Scene (390 × 844) & Guided Form</h4>
                <pre className="p-4 rounded-2xl bg-[#0B1F4D] text-[#E2E8F0] font-mono-tech text-xs overflow-x-auto leading-relaxed">
{`+----------------+
| Logo   Q  Menu |
+----------------+
|  3D phone zoom |
|  Problem title |
|  3 short steps |
|  Proof number  |
|  [  Do it   ]  |
+----------------+
| Task dock      |
+----------------+

GUIDED FORM FLOW
[1 Details] -> [2 OTP] -> [3 Review] -> [Done + ID]`}
                </pre>
              </div>
            </div>
          )}

          {tab === 'before-after' && (
            <div className="space-y-6">
              {BEFORE_AFTER_ITEMS.map((item) => (
                <div key={item.id} className="ss-card p-5 space-y-4">
                  <h4 className="text-xl font-extrabold text-[#0B1F4D]">{item.title}</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2.5">
                      <span className="inline-block text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#FEE2E2] text-[#B91C1C]">
                        BEFORE · Original Portal
                      </span>
                      <img src={item.originalImage} alt={`Before: ${item.title}`} className="w-full h-52 object-cover rounded-xl border border-[#D8E0EE]" />
                      <ul className="text-xs space-y-1 text-[#475569] list-disc pl-4">
                        {item.beforePoints.map((pt) => <li key={pt}>{pt}</li>)}
                      </ul>
                    </div>
                    <div className="space-y-2.5">
                      <span className="inline-block text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D]">
                        AFTER · One Phone, One Day Redesign
                      </span>
                      <img src={item.newImage} alt={`After: ${item.title}`} className="w-full h-52 object-cover rounded-xl border border-[#15803D]/40" />
                      <ul className="text-xs space-y-1 text-[#0B1F4D] font-medium list-disc pl-4">
                        {item.afterPoints.map((pt) => <li key={pt}>{pt}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'ai' && (
            <div className="ss-card p-6 space-y-4">
              <div className="p-4 rounded-2xl bg-[#FEF3C7] border border-[#F59E0B]/40 text-sm text-[#92400E] font-semibold">
                {AI_DISCLOSURE.rule}
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {AI_DISCLOSURE.items.map((item) => (
                  <div key={item.tool} className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#D8E0EE] space-y-2">
                    <h4 className="font-extrabold text-sm text-[#0B1F4D]">{item.tool}</h4>
                    <p className="text-xs text-[#475569]">{item.role}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
