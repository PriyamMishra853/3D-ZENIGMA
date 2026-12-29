import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Send, ShieldAlert, ArrowRight, Bot, Sparkles } from 'lucide-react';
import { ServiceId } from '../../data/sancharData';
import { Lang, SERVICE_HI, UI_TEXT } from '../../data/i18n';
import { AiMascot3D, MascotState } from '../three/AiMascot3D';

interface Message {
  id: number;
  role: 'assistant' | 'user';
  text: string;
  time: string;
  recommendedService?: ServiceId;
  recommendedLabel?: string;
}

interface Props {
  open: boolean;
  lang: Lang;
  liteMode: boolean;
  onClose: () => void;
  onOpenServiceForm: (id: ServiceId) => void;
}

function nowStamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const AiHelperPage: React.FC<Props> = ({
  open,
  lang,
  liteMode,
  onClose,
  onOpenServiceForm,
}) => {
  const t = UI_TEXT[lang].aiSection;
  const [status, setStatus] = useState<MascotState>('idle');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      text:
        lang === 'hi'
          ? 'नमस्ते! मैं संचार साथी AI सहायक हूँ। अपनी समस्या बताएं — जैसे खोया फ़ोन, फर्जी KYC कॉल, अज्ञात सिम, या IMEI जांच।'
          : 'Hello! I am the Sanchar Saathi AI Assistant. Tell me what happened — a lost phone, fake KYC call, unknown SIM, spam SMS, or IMEI check.',
      time: nowStamp(),
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, status]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const replyFor = (query: string): Omit<Message, 'id' | 'role' | 'time'> => {
    const q = query.toLowerCase();
    if (q.includes('lost') || q.includes('stolen') || q.includes('auto') || q.includes('खो') || q.includes('चोरी') || q.includes('ब्लॉक')) {
      return {
        text:
          lang === 'hi'
            ? 'चिंता न करें! तुरंत CEIR के ज़रिए अपना हैंडसेट सभी नेटवर्क पर ब्लॉक करें। पुलिस रिपोर्ट/e-FIR व डुप्लीकेट सिम तैयार रखें।'
            : 'Use CEIR immediately to block your handset across every Indian telecom network. Keep a police report/e-FIR and duplicate SIM ready for OTP.',
        recommendedService: 'ceir-block',
        recommendedLabel: lang === 'hi' ? SERVICE_HI['ceir-block'].ctaLabel : 'Block Lost Phone (CEIR)',
      };
    }
    if (q.includes('sim') || q.includes('connection') || q.includes('सिम') || q.includes('नाम')) {
      return {
        text:
          lang === 'hi'
            ? 'TAFCOP से OTP लॉगिन कर देखें कि आपके ID पर कितने सिम सक्रिय हैं। कोई अनजान नंबर दिखे तो “Not my number” मार्क करें।'
            : 'Sign in to TAFCOP with OTP to see every active SIM registered under your ID. Flag any unfamiliar number as “Not my number”.',
        recommendedService: 'tafcop-sim',
        recommendedLabel: lang === 'hi' ? SERVICE_HI['tafcop-sim'].ctaLabel : 'Check My Numbers (TAFCOP)',
      };
    }
    if (q.includes('imei') || q.includes('used') || q.includes('buy') || q.includes('पुराने') || q.includes('जांच')) {
      return {
        text:
          lang === 'hi'
            ? 'खरीदने से पहले *#06# डायल कर 15-अंकों का IMEI सत्यापित करें। बिना इंटरनेट के “KYM <IMEI>” को 14422 पर SMS करें।'
            : 'Dial *#06# before paying to verify the 15-digit IMEI, brand, and model. Offline option: SMS “KYM <IMEI>” to 14422.',
        recommendedService: 'imei-kym',
        recommendedLabel: lang === 'hi' ? SERVICE_HI['imei-kym'].ctaLabel : 'Verify IMEI Now (KYM)',
      };
    }
    if (q.includes('spam') || q.includes('promo') || q.includes('dnd') || q.includes('स्पैम') || q.includes('sms')) {
      return {
        text:
          lang === 'hi'
            ? 'यदि स्पैम पिछले 7 दिन में आया है तो 1909 पर DND शिकायत दर्ज करें। 7 दिन से पुराना है तो सीधे चक्षु पर रिपोर्ट करें।'
            : 'If the spam arrived within the last 7 days, file a DND complaint via 1909. If older than 7 days, report it directly on Chakshu.',
        recommendedService: 'chakshu-spam',
        recommendedLabel: lang === 'hi' ? SERVICE_HI['chakshu-spam'].ctaLabel : 'Report Spam (UCC)',
      };
    }
    if (q.includes('+91') || q.includes('abroad') || q.includes('international') || q.includes('विदेश') || q.includes('अंतर्राष्ट्रीय')) {
      return {
        text:
          lang === 'hi'
            ? 'यह अवैध SIM-बॉक्स स्पूफ़िंग हो सकती है। RICWIN पर +91 नंबर, तारीख और समय रिपोर्ट करें या 1963 पर कॉल करें।'
            : 'This may be an illegal SIM-box spoofing attack. Report the +91 number, date, and time to RICWIN (or call helpline 1963).',
        recommendedService: 'ricwin-intl',
        recommendedLabel: lang === 'hi' ? SERVICE_HI['ricwin-intl'].ctaLabel : 'Report Spoofed Call',
      };
    }
    if (q.includes('isp') || q.includes('wifi') || q.includes('broadband') || q.includes('पिन')) {
      return {
        text:
          lang === 'hi'
            ? 'अपने 6-अंकों के पिन कोड से अधिकृत श्रेणी A, B या C वायरलाइन ब्रॉडबैंड ISP खोजें।'
            : 'Search authorized Category A, B, or C wireline broadband ISPs directly by your 6-digit PIN code.',
        recommendedService: 'wireline-isp',
        recommendedLabel: lang === 'hi' ? SERVICE_HI['wireline-isp'].ctaLabel : 'Find ISP by PIN',
      };
    }
    return {
      text:
        lang === 'hi'
          ? 'पैसे नहीं कटे हैं तो चक्षु पर संदिग्ध धोखाधड़ी रिपोर्ट करें। यदि पैसे पहले ही कट चुके हैं, तो तुरंत 1930 पर कॉल करें।'
          : 'If no money was lost yet, report the call/SMS on Chakshu right away. If money was already deducted, call 1930 immediately.',
      recommendedService: 'chakshu-fraud',
      recommendedLabel: lang === 'hi' ? SERVICE_HI['chakshu-fraud'].ctaLabel : 'Report Fraud (Chakshu)',
    };
  };

  const sendMessage = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    setInput('');
    const userMsg: Message = { id: Date.now(), role: 'user', text: trimmed, time: nowStamp() };
    setMessages((prev) => [...prev, userMsg]);
    setStatus('thinking');

    window.setTimeout(() => {
      const r = replyFor(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'assistant', time: nowStamp(), ...r },
      ]);
      setStatus('replying');
      window.setTimeout(() => setStatus('idle'), 2600);
    }, 650);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#F4F7FC] flex flex-col overflow-hidden" role="dialog" aria-modal="true" aria-label={t.pageTitle}>
      <div className="ss-tricolor-bar" aria-hidden="true" />
      {/* Top Bar */}
      <div className="bg-[#0B1F4D] text-white px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 shrink-0 shadow-md">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="ss-touch-target px-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-extrabold flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{t.backHome}</span>
          </button>
          <div>
            <h2 className="text-base sm:text-xl font-extrabold flex items-center gap-2">
              <Bot className="w-5 h-5 text-[#F59E0B]" />
              {t.pageTitle}
            </h2>
            <p className="text-[11px] text-slate-300 hidden sm:block">{t.pageSub}</p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full text-[11px] font-extrabold bg-white/15 border border-white/20 flex items-center gap-1.5 shrink-0">
          <span
            className={`w-2 h-2 rounded-full ${
              status === 'thinking'
                ? 'bg-[#F59E0B] animate-pulse'
                : status === 'replying'
                ? 'bg-[#4ADE80]'
                : 'bg-[#60A5FA]'
            }`}
          />
          {status === 'thinking' ? t.statusThinking : status === 'replying' ? t.statusReplying : t.statusIdle}
        </span>
      </div>

      {/* Main Split Workspace */}
      <div className="flex-1 overflow-hidden max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 grid lg:grid-cols-12 gap-6">
        {/* Left: Interactive 3D AI Mascot Panel */}
        <div className="lg:col-span-4 flex flex-col gap-4 min-h-0">
          <div className="ss-card p-4 bg-gradient-to-b from-[#EBF2FF] to-white flex flex-col items-center">
            <div className="w-full h-48 sm:h-64">
              <AiMascot3D status={status} liteMode={liteMode} />
            </div>
            <div className="text-center mt-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1457D9]">
                <Sparkles className="w-3.5 h-3.5" />
                {status === 'thinking' ? t.statusThinking : status === 'replying' ? t.statusReplying : t.statusIdle}
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#FEE2E2] border border-[#B91C1C]/30 text-xs font-bold text-[#991B1B] flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{t.warning}</span>
          </div>

          <div className="hidden lg:flex flex-col gap-2 overflow-y-auto">
            {t.quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="text-left px-3.5 py-2.5 rounded-xl bg-white border border-[#D4DEED] hover:border-[#1457D9] hover:bg-[#EBF2FF] text-xs font-bold text-[#0B1F4D] transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Chat Thread */}
        <div className="lg:col-span-8 ss-card flex flex-col overflow-hidden min-h-0">
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#F8FAFC]">
            {messages.map((m) => (
              <div key={m.id} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    m.role === 'user'
                      ? 'bg-[#0B1F4D] text-white rounded-br-sm'
                      : 'bg-white border border-[#D4DEED] text-[#0B1F4D] rounded-bl-sm'
                  }`}
                >
                  <p>{m.text}</p>
                  {m.recommendedService && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenServiceForm(m.recommendedService!);
                      }}
                      className="mt-3 px-4 py-2 rounded-xl bg-[#1457D9] hover:bg-[#0F46B3] text-white text-xs font-extrabold flex items-center gap-1.5 transition-colors"
                    >
                      {m.recommendedLabel}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <span className="text-[10px] font-semibold text-[#64748B] mt-1 px-1">{m.time}</span>
              </div>
            ))}
            {status === 'thinking' && (
              <div className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white border border-[#D4DEED] text-xs font-bold text-[#475569]">
                <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-bounce [animation-delay:0.15s]" />
                <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-bounce [animation-delay:0.3s]" />
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Mobile Quick Chips */}
          <div className="lg:hidden px-3 py-2 bg-white border-t border-[#EDF2F8] flex gap-2 overflow-x-auto">
            {t.quickPrompts.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => sendMessage(p)}
                className="px-3 py-1.5 rounded-full bg-[#F4F7FC] border border-[#D4DEED] text-[11px] font-bold text-[#0B1F4D] whitespace-nowrap shrink-0"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 sm:p-4 bg-white border-t border-[#D4DEED] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.inputPlaceholder}
              className="flex-1 ss-touch-target px-4 rounded-xl border border-[#CBD5E1] text-sm text-[#0B1F4D] focus:border-[#1457D9]"
            />
            <button
              type="submit"
              className="ss-touch-target px-5 rounded-xl bg-[#1457D9] hover:bg-[#0F46B3] text-white font-extrabold text-sm flex items-center gap-2 transition-colors"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">{t.send}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
