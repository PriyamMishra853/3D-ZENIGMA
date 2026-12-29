import React, { useEffect, useState } from 'react';
import { X, PhoneCall, ShieldCheck, Bot, ArrowRight } from 'lucide-react';
import { Lang, UI_TEXT } from '../../data/i18n';

interface Props {
  open: boolean;
  lang: Lang;
  onDismiss: (dontShowAgain: boolean) => void;
  onOpenAi: () => void;
}

export const StartupNoticeModal: React.FC<Props> = ({ open, lang, onDismiss, onOpenAi }) => {
  const [dontShow, setDontShow] = useState(false);
  const t = UI_TEXT[lang].startup;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss(dontShow);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, dontShow, onDismiss]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="startup-notice-title"
    >
      {/* Backdrop dismissal */}
      <div
        className="fixed inset-0 bg-[#071533]/65 backdrop-blur-sm"
        onClick={() => onDismiss(dontShow)}
      />

      {/* Centered Responsive Card */}
      <div className="relative z-10 w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#D4DEED] overflow-hidden my-auto">
        <div className="ss-tricolor-bar" aria-hidden="true" />

        <div className="px-5 sm:px-7 py-5 bg-[#0B1F4D] text-white flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#F59E0B]" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider font-bold text-[#FDE68A]">
                {t.badge}
              </div>
              <h2 id="startup-notice-title" className="text-lg sm:text-xl font-extrabold leading-snug">
                {t.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onDismiss(dontShow)}
            className="ss-touch-target w-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors"
            aria-label="Close notice"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-4">
          <p className="text-sm sm:text-base text-[#334155] leading-relaxed">{t.body}</p>

          <div className="p-4 rounded-2xl bg-[#FEE2E2] border border-[#B91C1C]/30 flex items-start gap-3">
            <PhoneCall className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
            <div>
              <div className="font-extrabold text-sm text-[#991B1B]">{t.emergencyTitle}</div>
              <div className="text-xs sm:text-sm text-[#7F1D1D] mt-0.5">{t.emergencyBody}</div>
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-xs sm:text-sm text-[#475569] cursor-pointer select-none pt-1">
            <input
              type="checkbox"
              checked={dontShow}
              onChange={(e) => setDontShow(e.target.checked)}
              className="w-4 h-4 rounded accent-[#1457D9]"
            />
            <span>{t.dontShow}</span>
          </label>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onDismiss(dontShow)}
              className="flex-1 ss-touch-target px-5 py-3 rounded-xl bg-[#1457D9] hover:bg-[#0F46B3] text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              {t.continueBtn}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                onDismiss(dontShow);
                onOpenAi();
              }}
              className="ss-touch-target px-5 py-3 rounded-xl bg-[#F4F7FC] hover:bg-[#E8EEF8] border border-[#D4DEED] text-[#0B1F4D] font-extrabold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Bot className="w-4 h-4 text-[#1457D9]" />
              {t.aiBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
