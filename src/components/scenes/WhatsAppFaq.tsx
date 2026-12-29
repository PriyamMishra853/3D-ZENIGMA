import React, { useMemo, useRef, useState } from 'react';
import { Search, CheckCheck, ShieldCheck, Trash2, MessageCircle } from 'lucide-react';
import { FAQ_GROUPS } from '../../data/sancharData';
import { Lang, UI_TEXT } from '../../data/i18n';

interface ChatItem {
  id: string;
  q: string;
  a: string;
  group: string;
  time: string;
}

export const WhatsAppFaq: React.FC<{ lang: Lang }> = ({ lang }) => {
  const t = UI_TEXT[lang].faq;
  const [query, setQuery] = useState('');
  const firstItem = FAQ_GROUPS[0].items[0];
  const [thread, setThread] = useState<ChatItem[]>([
    {
      id: 'init',
      q: firstItem.q,
      a: firstItem.a,
      group: FAQ_GROUPS[0].title,
      time: '10:00 AM',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  const allQuestions = useMemo(
    () =>
      FAQ_GROUPS.flatMap((g) =>
        g.items.map((item, idx) => ({
          id: `${g.id}-${idx}`,
          group: g.title,
          q: item.q,
          a: item.a,
        }))
      ).filter(
        (item) =>
          !query.trim() ||
          item.q.toLowerCase().includes(query.toLowerCase()) ||
          item.group.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  );

  const askQuestion = (item: { id: string; group: string; q: string; a: string }) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setThread((prev) => [...prev, { ...item, id: `${item.id}-${Date.now()}`, time }]);
    window.setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
  };

  return (
    <div id="faqs" className="scroll-mt-28 space-y-6">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#15803D]">
          {t.eyebrow}
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1F4D] mt-1">{t.title}</h2>
        <p className="text-sm text-[#475569] mt-1">{t.subtitle}</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-5">
        {/* Left: Searchable Question Chips / List */}
        <div className="lg:col-span-5 ss-card p-4 flex flex-col gap-3 max-h-[500px]">
          <div className="relative">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full ss-touch-target pl-9 pr-3 rounded-xl border border-[#D4DEED] bg-[#F4F7FC] text-sm text-[#0B1F4D]"
            />
          </div>

          <div className="overflow-y-auto space-y-2 pr-1">
            {allQuestions.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => askQuestion(item)}
                className="w-full text-left p-3 rounded-xl bg-[#F4F7FC] hover:bg-[#DCFCE7] border border-[#D4DEED] hover:border-[#15803D]/50 transition-all group"
              >
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#1457D9]">
                  {item.group}
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#0B1F4D] leading-snug mt-0.5 flex items-start justify-between gap-2">
                  <span>{item.q}</span>
                  <MessageCircle className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5 opacity-60 group-hover:opacity-100" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: WhatsApp-Inspired Official Chat Thread */}
        <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#C8D5E8] shadow-lg flex flex-col h-[500px]">
          {/* Green Official Header */}
          <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#075E54]" />
              </div>
              <div>
                <div className="font-extrabold text-sm leading-tight">{t.chatHeader}</div>
                <div className="text-[11px] text-[#DCFCE7]">{t.chatStatus}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setThread([])}
              className="px-2.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold flex items-center gap-1"
              title={t.clearChat}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.clearChat}</span>
            </button>
          </div>

          {/* Chat Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#EFEAE2]">
            {thread.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <span className="px-4 py-2 rounded-xl bg-white/90 text-xs font-bold text-[#475569] shadow-sm">
                  {t.emptyHint}
                </span>
              </div>
            ) : (
              thread.map((msg) => (
                <div key={msg.id} className="space-y-2">
                  {/* User Question Bubble (Right) */}
                  <div className="flex justify-end">
                    <div className="max-w-[82%] bg-[#DCF8C6] text-[#0B1F4D] rounded-2xl rounded-tr-sm px-3.5 py-2.5 shadow-sm border border-[#BFE7A2]">
                      <div className="text-xs sm:text-sm font-bold">{msg.q}</div>
                      <div className="text-[10px] text-[#334155] flex items-center justify-end gap-1 mt-1">
                        <span>{msg.time}</span>
                        <CheckCheck className="w-3.5 h-3.5 text-[#1457D9]" />
                      </div>
                    </div>
                  </div>
                  {/* Official Answer Bubble (Left) */}
                  <div className="flex justify-start">
                    <div className="max-w-[86%] bg-white text-[#0B1F4D] rounded-2xl rounded-tl-sm px-3.5 py-2.5 shadow-sm border border-[#E2E8F0]">
                      <div className="text-[10px] font-extrabold text-[#075E54] uppercase tracking-wider mb-0.5">
                        {msg.group}
                      </div>
                      <div className="text-xs sm:text-sm leading-relaxed text-[#1E293B]">{msg.a}</div>
                      <div className="text-[10px] text-[#64748B] text-right mt-1">{msg.time}</div>
                    </div>
                  </div>
                </div>
              ))
            )}
            <div ref={endRef} />
          </div>
        </div>
      </div>
    </div>
  );
};
