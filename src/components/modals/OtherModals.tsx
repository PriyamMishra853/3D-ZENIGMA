import React, { useMemo, useState } from 'react';
import {
  X,
  Search,
  ExternalLink,
  AlertTriangle,
  Bot,
  Send,
  ShieldAlert,
  PlayCircle,
  Cookie,
  Check,
} from 'lucide-react';
import {
  AWARENESS_ITEMS,
  FAQ_GROUPS,
  SERVICE_SCENES,
  ServiceId,
  VIDEOS,
} from '../../data/sancharData';

/* 1. GLOBAL SEARCH MODAL */
export const SearchModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onSelectService: (id: ServiceId) => void;
  onJump: (id: string) => void;
}> = ({ open, onClose, onSelectService, onJump }) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const svc = SERVICE_SCENES.filter(
      (s) => !q || s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q) || s.shortTitle.toLowerCase().includes(q)
    ).slice(0, 5);
    const faqs = FAQ_GROUPS.flatMap((g) => g.items.map((i) => ({ ...i, group: g.title }))).filter(
      (f) => q && (f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q))
    ).slice(0, 4);
    const aw = AWARENESS_ITEMS.filter(
      (a) => q && (a.title.toLowerCase().includes(q) || a.tip.toLowerCase().includes(q))
    ).slice(0, 4);
    return { svc, faqs, aw };
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[85] flex items-start justify-center pt-16 px-4" role="dialog" aria-modal="true" aria-label="Global Search">
      <div className="fixed inset-0 bg-[#071533]/65 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#D8E0EE] overflow-hidden">
        <div className="p-4 border-b border-[#D8E0EE] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#1457D9] shrink-0" />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, FAQs, documents, IMEI, 1930, DND..."
            className="w-full text-base sm:text-lg outline-none text-[#0B1F4D] placeholder:text-[#94A3B8]"
          />
          <button
            type="button"
            onClick={onClose}
            className="ss-touch-target w-10 rounded-xl hover:bg-[#EDF2F8] flex items-center justify-center"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 max-h-[65vh] overflow-y-auto space-y-5">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
              Citizen Services
            </div>
            <div className="space-y-1.5">
              {results.svc.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectService(s.id);
                  }}
                  className="w-full text-left p-3 rounded-xl hover:bg-[#EBF2FF] flex items-center justify-between gap-3 transition-colors"
                >
                  <div>
                    <div className="font-bold text-sm text-[#0B1F4D]">{s.shortTitle}</div>
                    <div className="text-xs text-[#475569] line-clamp-1">{s.storyLine}</div>
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F7F9FC] border border-[#D8E0EE] text-[#1457D9] shrink-0">
                    Open
                  </span>
                </button>
              ))}
            </div>
          </div>

          {results.faqs.length > 0 && (
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
                Matching FAQs & Documents
              </div>
              <div className="space-y-2">
                {results.faqs.map((f, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      onClose();
                      onJump('about-faq');
                    }}
                    className="w-full text-left p-3 rounded-xl bg-[#F7F9FC] hover:bg-[#EBF2FF] transition-colors"
                  >
                    <div className="text-xs font-bold text-[#1457D9]">{f.group}</div>
                    <div className="text-sm font-bold text-[#0B1F4D]">{f.q}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.aw.length > 0 && (
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
                Awareness Guides
              </div>
              <div className="space-y-2">
                {results.aw.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onJump('awareness');
                    }}
                    className="w-full text-left p-3 rounded-xl bg-[#F7F9FC] hover:bg-[#FEF3C7] transition-colors"
                  >
                    <div className="text-sm font-bold text-[#0B1F4D]">{a.title}</div>
                    <div className="text-xs text-[#475569]">{a.tip}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* 2. EXTERNAL LINK WARNING MODAL */
export const ExternalLinkModal: React.FC<{
  url: string | null;
  onClose: () => void;
}> = ({ url, onClose }) => {
  if (!url) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-[#071533]/65 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#D8E0EE] p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#FEF3C7] text-[#92400E] flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-[#0B1F4D]">Leaving Sanchar Saathi</h3>
            <p className="text-sm text-[#475569] mt-1">
              You are being redirected to an external website outside the Department of Telecommunications portal.
            </p>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-[#F7F9FC] border border-[#D8E0EE] font-mono-tech text-xs break-all text-[#1457D9]">
          {url}
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="ss-touch-target px-4 rounded-xl border border-[#D8E0EE] font-bold text-[#0B1F4D] hover:bg-[#EDF2F8]"
          >
            Cancel
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="ss-touch-target px-5 rounded-xl bg-[#1457D9] text-white font-bold flex items-center gap-2 hover:bg-[#0F46B3]"
          >
            Continue
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

/* 3. VIDEO GUIDE MODAL */
export const VideoModal: React.FC<{
  videoTitle: string | null;
  onClose: () => void;
}> = ({ videoTitle, onClose }) => {
  if (!videoTitle) return null;
  const matched = VIDEOS.find((v) => v.title.toLowerCase().includes(videoTitle.toLowerCase().slice(0, 10))) || VIDEOS[0];
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-[#071533]/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-[#0B1F4D] text-white rounded-3xl overflow-hidden shadow-2xl border border-white/15">
        <div className="px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-[#F59E0B] font-bold">
              Official Walkthrough Guide · {matched.duration}
            </div>
            <h3 className="font-extrabold text-lg">{videoTitle}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ss-touch-target w-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center"
            aria-label="Close video preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="aspect-video bg-[#071533] flex flex-col items-center justify-center p-8 text-center gap-4">
          <div className="w-20 h-20 rounded-full bg-[#1457D9]/30 border-2 border-[#F59E0B] flex items-center justify-center">
            <PlayCircle className="w-10 h-10 text-[#F59E0B]" />
          </div>
          <p className="text-sm text-slate-200 max-w-md">{matched.desc}</p>
          <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-slate-300">
            Video embed placeholder — respects citizen cookie consent before loading YouTube.
          </span>
        </div>
      </div>
    </div>
  );
};

/* 4. NON-BLOCKING AI HELPER DRAWER */
export const AiHelperDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  onSelectService: (id: ServiceId) => void;
}> = ({ open, onClose, onSelectService }) => {
  const [input, setInput] = useState('');
  const [suggestion, setSuggestion] = useState<{ label: string; id: ServiceId; reason: string } | null>(null);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    const txt = input.toLowerCase();
    if (txt.includes('lost') || txt.includes('stolen') || txt.includes('auto') || txt.includes('block')) {
      setSuggestion({ label: 'Block Lost Phone (CEIR)', id: 'ceir-block', reason: 'It sounds like your handset is missing. Let’s lock its IMEI right away.' });
    } else if (txt.includes('sim') || txt.includes('number') || txt.includes('name')) {
      setSuggestion({ label: 'My Mobile Connections (TAFCOP)', id: 'tafcop-sim', reason: 'Check every active SIM registered under your ID and flag unknown ones.' });
    } else if (txt.includes('imei') || txt.includes('second') || txt.includes('used') || txt.includes('buy')) {
      setSuggestion({ label: 'Check IMEI Genuineness (KYM)', id: 'imei-kym', reason: 'Dial *#06# and verify whether the phone is genuine before paying.' });
    } else if (txt.includes('spam') || txt.includes('promo') || txt.includes('sms') || txt.includes('dnd')) {
      setSuggestion({ label: 'Report Spam / UCC', id: 'chakshu-spam', reason: 'Within 7 days use 1909/DND; after 7 days report directly on Chakshu.' });
    } else if (txt.includes('+91') || txt.includes('international') || txt.includes('abroad')) {
      setSuggestion({ label: 'Report International Call', id: 'ricwin-intl', reason: 'Expose spoofed foreign calls pretending to be local +91 numbers.' });
    } else if (txt.includes('wifi') || txt.includes('broadband') || txt.includes('isp') || txt.includes('pin')) {
      setSuggestion({ label: 'Know Your Wireline ISP', id: 'wireline-isp', reason: 'Find authorized Category A, B, or C broadband providers by PIN.' });
    } else if (txt.includes('bank') || txt.includes('helpline') || txt.includes('customer care')) {
      setSuggestion({ label: 'Trusted Contact Details', id: 'trusted-contacts', reason: 'Verify the real official bank phone number and email safely.' });
    } else {
      setSuggestion({ label: 'Chakshu Fraud Reporting', id: 'chakshu-fraud', reason: 'Report suspected fraud calls/SMS early. If money is lost, call 1930 first.' });
    }
  };

  if (!open) return null;

  return (
    <div className="fixed bottom-24 right-4 z-[75] w-[calc(100%-32px)] max-w-sm bg-white rounded-3xl shadow-2xl border border-[#D8E0EE] overflow-hidden" role="dialog" aria-label="AI Helper">
      <div className="px-5 py-3.5 bg-[#0B1F4D] text-white flex items-center justify-between">
        <div className="flex items-center gap-2 font-extrabold text-sm">
          <Bot className="w-5 h-5 text-[#F59E0B]" />
          Sanchar AI Helper
        </div>
        <button type="button" onClick={onClose} className="p-1 rounded-lg hover:bg-white/15" aria-label="Close AI Helper">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="p-4 space-y-3">
        <p className="text-xs text-[#475569]">
          Just tell me what happened in plain words — I’ll route you to the right form automatically.
        </p>
        <div className="p-2.5 rounded-xl bg-[#FEE2E2] text-[#991B1B] text-[11px] font-bold flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          Never share OTP, password, Aadhaar, or bank details here.
        </div>
        <form onSubmit={handleAnalyze} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. lost phone in auto..."
            className="flex-1 px-3 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:border-[#1457D9]"
          />
          <button
            type="submit"
            className="px-3.5 rounded-xl bg-[#1457D9] text-white flex items-center justify-center hover:bg-[#0F46B3]"
            aria-label="Route my problem"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        {suggestion && (
          <div className="p-3.5 rounded-2xl bg-[#EBF2FF] border border-[#1457D9]/25 space-y-2">
            <div className="text-xs font-semibold text-[#0B1F4D]">{suggestion.reason}</div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onSelectService(suggestion.id);
              }}
              className="w-full py-2 rounded-xl bg-[#1457D9] text-white text-xs font-extrabold hover:bg-[#0F46B3]"
            >
              Open {suggestion.label} →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* 5. NON-BLOCKING COOKIE CONSENT BAR */
export const CookieBanner: React.FC<{
  visible: boolean;
  onDismiss: (choice: 'essential' | 'all') => void;
}> = ({ visible, onDismiss }) => {
  if (!visible) return null;
  return (
    <div className="fixed bottom-24 left-4 z-30 w-[calc(100%-32px)] max-w-md bg-white/95 backdrop-blur-md border border-[#D8E0EE] rounded-2xl shadow-xl p-4 no-print">
      <div className="flex items-start gap-2.5">
        <Cookie className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
        <div className="space-y-2">
          <div className="text-xs text-[#0B1F4D] font-semibold">
            This website uses essential cookies for security. Third-party social embeds (YouTube, X, Facebook) stay paused until you allow them.
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onDismiss('essential')}
              className="px-3 py-1.5 rounded-lg border border-[#D8E0EE] text-xs font-bold text-[#0B1F4D] hover:bg-[#EDF2F8]"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={() => onDismiss('all')}
              className="px-3 py-1.5 rounded-lg bg-[#0B1F4D] text-white text-xs font-bold flex items-center gap-1 hover:bg-[#1457D9]"
            >
              <Check className="w-3.5 h-3.5" />
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
