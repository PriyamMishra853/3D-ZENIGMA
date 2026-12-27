import React from 'react';
import { ShieldAlert, Smartphone, Users, QrCode, LayoutGrid } from 'lucide-react';
import { ServiceId } from '../../data/sancharData';

interface QuickTaskDockProps {
  onSelectService: (id: ServiceId) => void;
  onJump: (sectionId: string) => void;
  onOpenDeliverables: () => void;
}

export const QuickTaskDock: React.FC<QuickTaskDockProps> = ({
  onSelectService,
  onJump,
  onOpenDeliverables,
}) => {
  const actions = [
    {
      label: 'Report Fraud',
      icon: ShieldAlert,
      accent: 'bg-[#B91C1C]',
      onClick: () => onSelectService('chakshu-fraud'),
    },
    {
      label: 'Block Phone',
      icon: Smartphone,
      accent: 'bg-[#1457D9]',
      onClick: () => onSelectService('ceir-block'),
    },
    {
      label: 'My Numbers',
      icon: Users,
      accent: 'bg-[#1457D9]',
      onClick: () => onSelectService('tafcop-sim'),
    },
    {
      label: 'Check IMEI',
      icon: QrCode,
      accent: 'bg-[#15803D]',
      onClick: () => onSelectService('imei-kym'),
    },
    {
      label: 'UX Study',
      icon: LayoutGrid,
      accent: 'bg-[#F59E0B] text-[#0B1F4D]',
      onClick: onOpenDeliverables,
    },
  ];

  return (
    <div
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] max-w-2xl no-print"
      role="navigation"
      aria-label="Quick Task Dock"
    >
      <div className="ss-glass-dock rounded-2xl p-1.5 sm:p-2 flex items-center justify-between gap-1 sm:gap-2">
        {actions.map((item) => {
          const Icon = item.icon;
          const isAmber = item.accent.includes('F59E0B');
          return (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="flex-1 ss-touch-target px-2 sm:px-3 py-2 rounded-xl hover:bg-white/15 active:scale-95 transition-all flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-white"
            >
              <span
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 ${item.accent} ${
                  isAmber ? 'text-[#0B1F4D]' : 'text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
              </span>
              <span className="text-[11px] sm:text-xs font-bold leading-none whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
