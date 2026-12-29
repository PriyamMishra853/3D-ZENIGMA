import React from 'react';
import { ShieldAlert, Smartphone, Users, QrCode, Bot } from 'lucide-react';
import { ServiceId } from '../../data/sancharData';
import { Lang, UI_TEXT } from '../../data/i18n';

interface QuickTaskDockProps {
  lang: Lang;
  onSelectService: (id: ServiceId) => void;
  onOpenAiPage: () => void;
}

export const QuickTaskDock: React.FC<QuickTaskDockProps> = ({
  lang,
  onSelectService,
  onOpenAiPage,
}) => {
  const t = UI_TEXT[lang].dock;

  const actions = [
    {
      label: t.fraud,
      icon: ShieldAlert,
      accent: 'bg-[#B91C1C] text-white',
      onClick: () => onSelectService('chakshu-fraud'),
    },
    {
      label: t.block,
      icon: Smartphone,
      accent: 'bg-[#1457D9] text-white',
      onClick: () => onSelectService('ceir-block'),
    },
    {
      label: t.sims,
      icon: Users,
      accent: 'bg-[#1457D9] text-white',
      onClick: () => onSelectService('tafcop-sim'),
    },
    {
      label: t.imei,
      icon: QrCode,
      accent: 'bg-[#15803D] text-white',
      onClick: () => onSelectService('imei-kym'),
    },
    {
      label: t.ai,
      icon: Bot,
      accent: 'bg-[#F59E0B] text-[#0B1F4D]',
      onClick: onOpenAiPage,
    },
  ];

  return (
    <div
      className="fixed bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-20px)] max-w-2xl no-print"
      role="navigation"
      aria-label="Quick Task Dock"
    >
      <div className="ss-glass-dock rounded-2xl p-1.5 flex items-center justify-between gap-1 sm:gap-1.5">
        {actions.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="flex-1 ss-touch-target px-1.5 sm:px-3 py-1.5 rounded-xl hover:bg-white/15 active:scale-95 transition-all flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-white"
            >
              <span className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 ${item.accent}`}>
                <Icon className="w-4 h-4" />
              </span>
              <span className="text-[10px] sm:text-xs font-bold leading-none whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
