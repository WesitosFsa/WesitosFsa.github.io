import { useState } from 'react'
import { experiences } from '../data/skills'
import type { Lang } from '../i18n/translations'

interface Win98ExperienceDialogProps {
  lang: Lang
}

const tabLabels = [
  'Seit Ingenieros',
  'Game Jam Plus',
  'Cochasquí Thesis',
  'VirtualWolf',
] as const

const tabPeriods: Record<number, Record<Lang, string>> = {
  0: { en: 'Apr 2026 – Present', es: 'Abr 2026 – Presente' },
  1: { en: '2025 – 2026', es: '2025 – 2026' },
  2: { en: '2025', es: '2025' },
  3: { en: '2024', es: '2024' },
}

const bevelRaised = {
  borderWidth: '2px',
  borderStyle: 'solid',
  borderColor: '#ffffff #808080 #808080 #ffffff',
} as const

const bevelSunken = {
  borderWidth: '2px',
  borderStyle: 'solid',
  borderColor: '#808080 #ffffff #ffffff #808080',
} as const

export function Win98ExperienceDialog({ lang }: Win98ExperienceDialogProps) {
  const [activeTab, setActiveTab] = useState(0)
  const currentExp = experiences[activeTab]

  return (
    <div
      className="w-full max-w-2xl mx-auto bg-[#C0C0C0] text-[#000000] select-none shadow-[4px_4px_0_rgba(0,0,0,0.45)]"
      style={{
        ...bevelRaised,
        fontFamily: '"Tahoma", "MS Sans Serif", "DM Sans", sans-serif',
      }}
    >
      {/* ==================== TITLE BAR ==================== */}
      <div className="bg-[#000080] px-2 py-1 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span
            aria-hidden="true"
            className="inline-block w-3.5 h-3.5 bg-[#C0C0C0] border border-white shrink-0"
          />
          <span className="text-white text-xs sm:text-[13px] font-bold tracking-wide truncate">
            Experience_Properties.exe
          </span>
        </div>

        {/* Classic Minimize / Maximize / Close buttons */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            aria-label="Minimize"
            className="w-5 h-5 bg-[#C0C0C0] text-black text-[11px] font-bold leading-none flex items-center justify-center cursor-pointer active:translate-y-px"
            style={bevelRaised}
          >
            _
          </button>
          <button
            type="button"
            aria-label="Maximize"
            className="w-5 h-5 bg-[#C0C0C0] text-black text-[10px] font-bold leading-none flex items-center justify-center cursor-pointer active:translate-y-px"
            style={bevelRaised}
          >
            □
          </button>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setActiveTab(0)}
            className="w-5 h-5 bg-[#C0C0C0] text-black text-xs font-bold leading-none flex items-center justify-center cursor-pointer active:translate-y-px"
            style={bevelRaised}
          >
            ×
          </button>
        </div>
      </div>

      {/* ==================== DIALOG BODY ==================== */}
      <div className="p-3 sm:p-4">
        {/* Tabs Row (responsive wrap so no overflow on mobile) */}
        <div role="tablist" aria-label="Work experience tabs" className="flex flex-wrap items-end gap-0.5 px-0.5">
          {tabLabels.map((label, idx) => {
            const isActive = idx === activeTab
            return (
              <button
                key={label}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(idx)}
                className={`px-2.5 sm:px-3 py-1.5 text-xs sm:text-[13px] cursor-pointer transition-none rounded-t-[3px] ${
                  isActive
                    ? 'bg-[#C0C0C0] text-black font-bold relative z-10 -mb-[2px] pb-2'
                    : 'bg-[#A8A8A8] text-[#222222] font-normal hover:bg-[#B6B6B6]'
                }`}
                style={{
                  borderTop: '2px solid #ffffff',
                  borderLeft: '2px solid #ffffff',
                  borderRight: '2px solid #808080',
                  borderBottom: isActive ? '2px solid #C0C0C0' : '2px solid #808080',
                }}
              >
                {label}
              </button>
            )
          })}
        </div>

        {/* Tab Content Panel */}
        <div
          role="tabpanel"
          className="bg-[#C0C0C0] p-3.5 sm:p-5 relative z-0 min-h-[220px]"
          style={bevelRaised}
        >
          <div className="bg-[#DFDFDF] p-3.5 sm:p-4 select-text" style={bevelSunken}>
            <h3
              className="text-sm sm:text-base font-bold text-[#000080] leading-snug"
              style={{ fontFamily: '"Tahoma", "MS Sans Serif", "DM Sans", sans-serif', letterSpacing: 'normal' }}
            >
              {currentExp.role[lang]}
            </h3>
            <p className="text-xs font-bold text-[#333333] mt-1 mb-3">
              {tabPeriods[activeTab][lang]}
            </p>
            <ul className="space-y-2 text-xs sm:text-[13px] text-[#111111] list-disc list-inside leading-relaxed">
              {currentExp.bullets[lang].map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Action Buttons: [OK] [Cancel] [Apply] */}
        <div className="flex justify-end items-center gap-2 mt-3.5">
          <button
            type="button"
            onClick={() => setActiveTab((prev) => (prev + 1) % tabLabels.length)}
            className="min-w-[74px] px-3 py-1 bg-[#C0C0C0] text-black text-xs font-medium cursor-pointer active:translate-y-px"
            style={bevelRaised}
          >
            OK
          </button>
          <button
            type="button"
            onClick={() => setActiveTab(0)}
            className="min-w-[74px] px-3 py-1 bg-[#C0C0C0] text-black text-xs font-medium cursor-pointer active:translate-y-px"
            style={bevelRaised}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => setActiveTab(activeTab)}
            className="min-w-[74px] px-3 py-1 bg-[#C0C0C0] text-black text-xs font-medium cursor-pointer active:translate-y-px"
            style={bevelRaised}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  )
}
