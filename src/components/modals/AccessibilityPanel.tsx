import React from 'react';
import { X, Contrast, EyeOff, Link2, MousePointer2, RotateCcw, Type, SunMoon, Palette } from 'lucide-react';

export interface A11yState {
  highContrast: boolean;
  invert: boolean;
  saturation: number;
  fontScale: number;
  highlightLinks: boolean;
  hideImages: boolean;
  bigCursor: boolean;
}

interface Props {
  open: boolean;
  onClose: () => void;
  state: A11yState;
  onChange: (next: A11yState) => void;
  onReset: () => void;
  simpleMode: boolean;
  onToggleSimpleMode: () => void;
}

export const AccessibilityPanel: React.FC<Props> = ({
  open,
  onClose,
  state,
  onChange,
  onReset,
  simpleMode,
  onToggleSimpleMode,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-end p-4" role="dialog" aria-modal="true" aria-label="Accessibility controls">
      <div className="fixed inset-0 bg-[#071533]/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#D8E0EE] p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#D8E0EE]">
          <div>
            <h2 className="text-xl font-extrabold text-[#0B1F4D]">Accessibility Controls</h2>
            <p className="text-xs text-[#475569]">WCAG 2.2 AA · All 9 Portal Tools</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ss-touch-target w-11 rounded-xl border border-[#D8E0EE] flex items-center justify-center hover:bg-[#FEE2E2]"
            aria-label="Close accessibility panel"
          >
            <X className="w-5 h-5 text-[#0B1F4D]" />
          </button>
        </div>

        {/* Simple Mode Toggle */}
        <div className="mb-4 p-4 rounded-2xl bg-[#EBF2FF] border border-[#1457D9]/30 flex items-center justify-between gap-3">
          <div>
            <div className="font-bold text-sm text-[#0B1F4D]">Simple Mode (No 3D / Motion)</div>
            <div className="text-xs text-[#475569]">Turns on automatically for reduced-motion devices.</div>
          </div>
          <button
            type="button"
            onClick={onToggleSimpleMode}
            className={`ss-touch-target px-4 rounded-xl text-xs font-extrabold ${
              simpleMode ? 'bg-[#15803D] text-white' : 'bg-white text-[#0B1F4D] border border-[#D8E0EE]'
            }`}
          >
            {simpleMode ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Text Scale */}
        <div className="mb-4 p-4 rounded-2xl border border-[#D8E0EE]">
          <div className="flex items-center gap-2 font-bold text-sm text-[#0B1F4D] mb-2">
            <Type className="w-4 h-4 text-[#1457D9]" />
            Text Size ({Math.round(state.fontScale * 100)}%)
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => onChange({ ...state, fontScale: Math.max(0.88, +(state.fontScale - 0.1).toFixed(2)) })}
              className="ss-touch-target rounded-xl border border-[#D8E0EE] font-bold hover:bg-[#EDF2F8]"
            >
              A−
            </button>
            <button
              type="button"
              onClick={() => onChange({ ...state, fontScale: 1 })}
              className="ss-touch-target rounded-xl border border-[#D8E0EE] font-bold text-xs hover:bg-[#EDF2F8]"
            >
              Default
            </button>
            <button
              type="button"
              onClick={() => onChange({ ...state, fontScale: Math.min(1.35, +(state.fontScale + 0.1).toFixed(2)) })}
              className="ss-touch-target rounded-xl border border-[#D8E0EE] font-bold hover:bg-[#EDF2F8]"
            >
              A+
            </button>
          </div>
        </div>

        {/* Saturation */}
        <div className="mb-4 p-4 rounded-2xl border border-[#D8E0EE]">
          <div className="flex items-center justify-between text-sm font-bold text-[#0B1F4D] mb-2">
            <span className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-[#1457D9]" />
              Saturation
            </span>
            <span className="font-mono-tech text-xs">{Math.round(state.saturation * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1.8"
            step="0.2"
            value={state.saturation}
            onChange={(e) => onChange({ ...state, saturation: parseFloat(e.target.value) })}
            className="w-full accent-[#1457D9]"
            aria-label="Color saturation"
          />
        </div>

        {/* Toggle Tiles */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {[
            { key: 'highContrast', label: 'High Contrast', icon: Contrast, active: state.highContrast },
            { key: 'invert', label: 'Invert Colors', icon: SunMoon, active: state.invert },
            { key: 'highlightLinks', label: 'Highlight Links', icon: Link2, active: state.highlightLinks },
            { key: 'hideImages', label: 'Hide Images', icon: EyeOff, active: state.hideImages },
            { key: 'bigCursor', label: 'Big Cursor', icon: MousePointer2, active: state.bigCursor },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.key}
                type="button"
                onClick={() => onChange({ ...state, [tool.key]: !tool.active })}
                className={`ss-touch-target p-3 rounded-2xl border text-left transition-all flex flex-col gap-1.5 ${
                  tool.active
                    ? 'bg-[#0B1F4D] text-white border-[#0B1F4D]'
                    : 'bg-[#F7F9FC] text-[#0B1F4D] border-[#D8E0EE] hover:border-[#1457D9]'
                }`}
                aria-pressed={tool.active}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-bold">{tool.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onReset}
          className="w-full ss-touch-target rounded-2xl bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]/40 font-extrabold flex items-center justify-center gap-2 hover:bg-[#FDE68A]"
        >
          <RotateCcw className="w-4 h-4" />
          Reset All Settings
        </button>
      </div>
    </div>
  );
};
