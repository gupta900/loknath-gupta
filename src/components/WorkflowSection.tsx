import { useState } from 'react';
import { Language, UI_COPY, WORKFLOW_STEPS } from '../data/profile';

interface WorkflowSectionProps {
  lang: Language;
}

export function WorkflowSection({ lang }: WorkflowSectionProps) {
  const [activeId, setActiveId] = useState<string>(WORKFLOW_STEPS[2].id);
  const activeStep = WORKFLOW_STEPS.find((s) => s.id === activeId) ?? WORKFLOW_STEPS[0];

  return (
    <section className="bg-[#FFFFFF] border-b border-[#E4E4E7]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#B45309] mb-2">{UI_COPY.workflow.kicker[lang]}</p>
            <h2
              className="font-display font-bold tracking-tight text-[#111318] max-w-[26ch]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              {UI_COPY.workflow.heading[lang]}
            </h2>
          </div>
          <p className="text-sm text-[#52525B] max-w-[42ch] leading-relaxed">
            {UI_COPY.workflow.sub[lang]}
          </p>
        </div>

        {/* Interactive 5-stage horizontal selector strip */}
        <div
          role="tablist"
          aria-label="Warehouse floor workflow stages"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-[#E4E4E7] rounded-xl overflow-hidden bg-[#FAFAFA]"
        >
          {WORKFLOW_STEPS.map((step, idx) => {
            const isActive = step.id === activeId;
            return (
              <button
                key={step.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(step.id)}
                className={`text-left p-5 transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-3 ${
                  idx !== 0 ? 'border-t sm:border-t-0 lg:border-l border-[#E4E4E7]' : ''
                } ${
                  idx >= 2 ? 'sm:border-t lg:border-t-0' : ''
                } ${
                  idx === 1 || idx === 3 ? 'sm:border-l border-[#E4E4E7]' : ''
                } ${
                  isActive
                    ? 'bg-[#111318] text-[#FFFFFF]'
                    : 'bg-[#FAFAFA] text-[#111318] hover:bg-[#F1F2F4]'
                }`}
              >
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-[#F59E0B]' : 'text-[#71717A]'
                  }`}
                >
                  {step.number}.
                </span>
                <div>
                  <span className="font-display text-[15px] font-semibold block leading-snug">
                    {step.label[lang]}
                  </span>
                  <span
                    className={`text-xs block mt-1 leading-relaxed ${
                      isActive ? 'text-[#D4D4D8]' : 'text-[#52525B]'
                    }`}
                  >
                    {step.short[lang]}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active stage detail panel + architectural forklift & bay schematic */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-[#E4E4E7] rounded-xl bg-[#FAFAFA] p-6 md:p-8">
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#52525B] mb-2">
                <span className="font-mono text-[#B45309] tabular-nums">{activeStep.number}.</span>
                <span aria-hidden="true">·</span>
                <span>{UI_COPY.workflow.recordLabel[lang]}: {activeStep.record[lang]}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#111318] tracking-tight">
                {activeStep.label[lang]}
              </h3>

              <ul className="mt-5 space-y-3.5">
                {activeStep.checks[lang].map((point) => (
                  <li key={point} className="text-sm md:text-[15px] text-[#3F3F46] leading-relaxed flex gap-3">
                    <span className="font-mono text-xs text-[#B45309] mt-1 shrink-0" aria-hidden="true">
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#E4E4E7] flex items-center justify-between text-xs text-[#52525B]">
              <span>{UI_COPY.workflow.recordLabel[lang]}</span>
              <span className="font-medium text-[#111318]">{activeStep.record[lang]}</span>
            </div>
          </div>

          {/* Crisp technical schematic illustration */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4E4E7] rounded-lg p-5 flex flex-col justify-center">
            <svg
              viewBox="0 0 420 220"
              className="w-full h-auto"
              role="img"
              aria-label="Schematic of warehouse bay, pallet rack, forklift, and dispatch truck"
            >
              {/* Floor datum line */}
              <line x1="16" y1="184" x2="404" y2="184" stroke="#111318" strokeWidth="1.5" />

              {/* Zone 1: Receiving Bay */}
              <g opacity={activeId === 'receiving' ? 1 : 0.35}>
                <rect x="24" y="132" width="54" height="52" fill={activeId === 'receiving' ? '#FEF3C7' : '#F4F4F5'} stroke={activeId === 'receiving' ? '#D97706' : '#A1A1AA'} strokeWidth="1.5" />
                <rect x="34" y="146" width="16" height="16" fill="none" stroke={activeId === 'receiving' ? '#B45309' : '#71717A'} strokeWidth="1.25" />
                <rect x="52" y="146" width="16" height="16" fill="none" stroke={activeId === 'receiving' ? '#B45309' : '#71717A'} strokeWidth="1.25" />
                <rect x="43" y="162" width="25" height="16" fill="none" stroke={activeId === 'receiving' ? '#B45309' : '#71717A'} strokeWidth="1.25" />
                <text x="51" y="202" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill={activeId === 'receiving' ? '#111318' : '#71717A'}>01 IN</text>
              </g>

              {/* Zone 2: FIFO Pallet Racking */}
              <g opacity={activeId === 'putaway' || activeId === 'reconcile' ? 1 : 0.38}>
                <rect x="98" y="48" width="84" height="136" fill="none" stroke={activeId === 'putaway' ? '#D97706' : '#71717A'} strokeWidth="1.5" />
                <line x1="98" y1="92" x2="182" y2="92" stroke={activeId === 'putaway' ? '#D97706' : '#71717A'} strokeWidth="1.5" />
                <line x1="98" y1="138" x2="182" y2="138" stroke={activeId === 'putaway' ? '#D97706' : '#71717A'} strokeWidth="1.5" />
                {/* Pallets */}
                <rect x="108" y="64" width="28" height="24" fill={activeId === 'putaway' ? '#FEF3C7' : '#F4F4F5'} stroke={activeId === 'putaway' ? '#B45309' : '#71717A'} strokeWidth="1.2" />
                <rect x="144" y="64" width="28" height="24" fill={activeId === 'putaway' ? '#FEF3C7' : '#F4F4F5'} stroke={activeId === 'putaway' ? '#B45309' : '#71717A'} strokeWidth="1.2" />
                <rect x="108" y="108" width="28" height="26" fill={activeId === 'reconcile' ? '#FEF3C7' : '#F4F4F5'} stroke={activeId === 'reconcile' ? '#B45309' : '#71717A'} strokeWidth="1.2" />
                <rect x="144" y="108" width="28" height="26" fill={activeId === 'reconcile' ? '#FEF3C7' : '#F4F4F5'} stroke={activeId === 'reconcile' ? '#B45309' : '#71717A'} strokeWidth="1.2" />
                <rect x="108" y="152" width="64" height="28" fill={activeId === 'putaway' || activeId === 'reconcile' ? '#FEF3C7' : '#F4F4F5'} stroke={activeId === 'reconcile' ? '#B45309' : '#71717A'} strokeWidth="1.2" />
                {activeId === 'reconcile' && (
                  <g>
                    <circle cx="176" cy="52" r="10" fill="#111318" />
                    <path d="M171.5 52 L174.5 55 L180.5 49" fill="none" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                )}
                <text x="140" y="202" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill={activeId === 'putaway' || activeId === 'reconcile' ? '#111318' : '#71717A'}>
                  {activeId === 'reconcile' ? '04 COUNT' : '02 FIFO'}
                </text>
              </g>

              {/* Zone 3: Forklift Silhouette (Counterbalance) */}
              <g opacity={activeId === 'handling' ? 1 : 0.42}>
                {/* Mast */}
                <line x1="258" y1="74" x2="258" y2="176" stroke={activeId === 'handling' ? '#111318' : '#71717A'} strokeWidth="3" />
                <line x1="264" y1="74" x2="264" y2="176" stroke={activeId === 'handling' ? '#111318' : '#71717A'} strokeWidth="1.5" />
                {/* Forks */}
                <path d="M264 134 H296" stroke={activeId === 'handling' ? '#D97706' : '#71717A'} strokeWidth="3" strokeLinecap="round" />
                {/* Raised Pallet Load */}
                <rect x="270" y="102" width="24" height="28" fill={activeId === 'handling' ? '#FEF3C7' : '#F4F4F5'} stroke={activeId === 'handling' ? '#D97706' : '#71717A'} strokeWidth="1.5" />
                {/* Chassis & Overhead Guard */}
                <path d="M206 144 H258 V172 H206 Z" fill={activeId === 'handling' ? '#111318' : '#71717A'} />
                <path d="M214 144 V104 H252 V144" fill="none" stroke={activeId === 'handling' ? '#111318' : '#71717A'} strokeWidth="2.5" />
                {/* Counterweight stripe */}
                <rect x="206" y="146" width="12" height="16" fill={activeId === 'handling' ? '#F59E0B' : '#A1A1AA'} />
                {/* Wheels */}
                <circle cx="218" cy="174" r="10" fill="#FFFFFF" stroke={activeId === 'handling' ? '#111318' : '#71717A'} strokeWidth="3" />
                <circle cx="249" cy="172" r="12" fill="#FFFFFF" stroke={activeId === 'handling' ? '#111318' : '#71717A'} strokeWidth="3" />
                <text x="242" y="202" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill={activeId === 'handling' ? '#111318' : '#71717A'}>03 LIFT</text>
              </g>

              {/* Zone 5: Dispatch Truck */}
              <g opacity={activeId === 'dispatch' ? 1 : 0.35}>
                <rect x="314" y="106" width="58" height="66" fill={activeId === 'dispatch' ? '#FEF3C7' : '#F4F4F5'} stroke={activeId === 'dispatch' ? '#D97706' : '#71717A'} strokeWidth="1.5" />
                <path d="M372 126 H392 L400 144 V172 H372 Z" fill={activeId === 'dispatch' ? '#111318' : '#71717A'} />
                <circle cx="332" cy="174" r="9" fill="#FFFFFF" stroke={activeId === 'dispatch' ? '#111318' : '#71717A'} strokeWidth="2.5" />
                <circle cx="386" cy="174" r="9" fill="#FFFFFF" stroke={activeId === 'dispatch' ? '#111318' : '#71717A'} strokeWidth="2.5" />
                <text x="357" y="202" textAnchor="middle" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill={activeId === 'dispatch' ? '#111318' : '#71717A'}>05 OUT</text>
              </g>
            </svg>
            <p className="mt-3 text-center text-xs text-[#71717A] font-mono tabular-nums">
              {activeStep.number} / 05 — {activeStep.label[lang]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
