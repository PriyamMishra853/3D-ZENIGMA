import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldAlert,
  MessageSquareWarning,
  Smartphone,
  Users,
  QrCode,
  Globe,
  Wifi,
  BadgeCheck,
  Hand,
} from 'lucide-react';
import { SceneKey, SERVICE_SCENES, ServiceId } from '../../data/sancharData';
import { Lang, SERVICE_HI, UI_TEXT } from '../../data/i18n';
import { SancharPhone3D } from '../three/SancharPhone3D';

const ICONS: Record<ServiceId, React.ComponentType<{ className?: string }>> = {
  'chakshu-fraud': ShieldAlert,
  'chakshu-spam': MessageSquareWarning,
  'ceir-block': Smartphone,
  'tafcop-sim': Users,
  'imei-kym': QrCode,
  'ricwin-intl': Globe,
  'wireline-isp': Wifi,
  'trusted-contacts': BadgeCheck,
};

// Radial positions around center for desktop scatter (percentages)
const RADIAL_OFFSETS = [
  { x: -195, y: -155 },
  { x: 195, y: -155 },
  { x: -230, y: -42 },
  { x: 230, y: -42 },
  { x: -220, y: 78 },
  { x: 220, y: 78 },
  { x: -165, y: 175 },
  { x: 165, y: 175 },
];

interface Props {
  lang: Lang;
  liteMode: boolean;
  onSelectService: (id: ServiceId) => void;
}

export const HeroPhoneInteractive: React.FC<Props> = ({ lang, liteMode, onSelectService }) => {
  const [scattered, setScattered] = useState(false);
  const [hoveredId, setHoveredId] = useState<ServiceId | null>(null);
  const t = UI_TEXT[lang].hero;

  const activeScene: SceneKey = hoveredId ?? 'hero';

  const getLabel = (id: ServiceId, fallback: string) =>
    lang === 'hi' ? SERVICE_HI[id]?.shortTitle ?? fallback : fallback;

  return (
    <div className="w-full flex flex-col items-center">
      <div className="relative w-full h-[360px] sm:h-[440px] lg:h-[500px] flex items-center justify-center select-none">
        {liteMode ? (
          <button
            type="button"
            onClick={() => setScattered((s) => !s)}
            className="relative group w-full max-w-md h-full flex items-center justify-center rounded-3xl overflow-hidden border border-[#D4DEED] shadow-xl bg-white"
            aria-label={scattered ? t.ctaTapClose : t.ctaTapHint}
          >
            <img
              src="/images/banners/banner-hero.jpg"
              alt="Sanchar Saathi interactive phone preview"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ) : (
          <SancharPhone3D
            activeScene={activeScene}
            scrollProgress={0}
            zoomed={Boolean(hoveredId)}
            onPhoneClick={() => setScattered((s) => !s)}
          />
        )}

        {/* Desktop Radial Scattered 8 Feature Pills */}
        <div className="hidden lg:block pointer-events-none absolute inset-0">
          <AnimatePresence>
            {scattered &&
              SERVICE_SCENES.map((svc, idx) => {
                const Icon = ICONS[svc.id];
                const pos = RADIAL_OFFSETS[idx];
                const isActive = hoveredId === svc.id;
                return (
                  <motion.button
                    key={svc.id}
                    type="button"
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                    animate={{
                      opacity: 1,
                      x: pos.x,
                      y: pos.y,
                      scale: isActive ? 1.08 : 1,
                    }}
                    exit={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22, delay: idx * 0.03 }}
                    onMouseEnter={() => setHoveredId(svc.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(svc.id)}
                    onBlur={() => setHoveredId(null)}
                    onClick={() => onSelectService(svc.id)}
                    className={`pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3.5 py-2.5 rounded-2xl shadow-xl border flex items-center gap-2 text-xs font-extrabold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#0B1F4D] text-white border-[#F59E0B]'
                        : 'bg-white/95 backdrop-blur-md text-[#0B1F4D] border-[#C8D5E8] hover:border-[#1457D9]'
                    }`}
                  >
                    <span
                      className="w-7 h-7 rounded-lg text-white flex items-center justify-center shrink-0"
                      style={{ backgroundColor: svc.accentColor }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span>{getLabel(svc.id, svc.shortTitle)}</span>
                  </motion.button>
                );
              })}
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive Toggle Hint Pill */}
      <button
        type="button"
        onClick={() => setScattered((s) => !s)}
        className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#C8D5E8] hover:border-[#1457D9] shadow-sm text-xs font-extrabold text-[#0B1F4D] transition-colors"
      >
        <Hand className="w-4 h-4 text-[#1457D9]" />
        {scattered ? t.ctaTapClose : t.ctaTapHint}
      </button>

      {/* Mobile / Tablet Clean Responsive Grid (Always accessible when scattered or tapped) */}
      <div className={`lg:hidden w-full mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 transition-all ${scattered ? 'opacity-100' : 'opacity-95'}`}>
        {SERVICE_SCENES.map((svc) => {
          const Icon = ICONS[svc.id];
          const isActive = hoveredId === svc.id;
          return (
            <button
              key={svc.id}
              type="button"
              onClick={() => {
                setHoveredId(svc.id);
                onSelectService(svc.id);
              }}
              className={`p-2.5 rounded-xl border text-left flex items-center gap-2 text-[11px] font-bold transition-all ${
                isActive
                  ? 'bg-[#0B1F4D] text-white border-[#F59E0B]'
                  : 'bg-white text-[#0B1F4D] border-[#D4DEED]'
              }`}
            >
              <span
                className="w-6 h-6 rounded-lg text-white flex items-center justify-center shrink-0"
                style={{ backgroundColor: svc.accentColor }}
              >
                <Icon className="w-3.5 h-3.5" />
              </span>
              <span className="leading-tight line-clamp-2">{getLabel(svc.id, svc.shortTitle)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
