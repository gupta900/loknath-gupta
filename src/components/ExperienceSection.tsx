import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { EXPERIENCES, ExperienceItem, Language, UI_COPY } from '../data/profile';

interface ExperienceSectionProps {
  lang: Language;
}

type SectorFilter = 'all' | 'warehouse' | 'forklift' | 'manufacturing';

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const [filter, setFilter] = useState<SectorFilter>('all');
  const [selectedRole, setSelectedRole] = useState<ExperienceItem | null>(null);

  const visibleRoles =
    filter === 'all' ? EXPERIENCES : EXPERIENCES.filter((role) => role.sector === filter);

  const filterKeys: SectorFilter[] = ['all', 'warehouse', 'forklift', 'manufacturing'];

  useEffect(() => {
    if (!selectedRole) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRole(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedRole]);

  return (
    <section id="experience" className="bg-[#FFFFFF] border-b border-[#E4E4E7]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#B45309] mb-2">
              {UI_COPY.experience.kicker[lang]}
            </p>
            <h2
              className="font-display font-bold tracking-tight text-[#111318] max-w-[26ch]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              {UI_COPY.experience.heading[lang]}
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter experience by sector"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F1F2F4] border border-[#E4E4E7] rounded-lg w-fit"
          >
            {filterKeys.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FFFFFF] text-[#111318] shadow-xs'
                      : 'text-[#52525B] hover:text-[#111318]'
                  }`}
                >
                  {UI_COPY.experience.filters[key][lang]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[#E4E4E7]">
          {visibleRoles.map((item) => (
            <article
              key={item.id}
              className="py-8 md:py-10 border-b border-[#E4E4E7] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-3 flex flex-col gap-1">
                <span className="font-mono text-sm font-medium text-[#111318] tabular-nums">
                  {item.period}
                </span>
                <span className="text-sm text-[#52525B]">{item.location[lang]}</span>
                <span className="text-xs text-[#B45309] mt-1">{item.sectorLabel[lang]}</span>
              </div>

              <div className="lg:col-span-9">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#111318] tracking-tight">
                      {item.role[lang]}
                    </h3>
                    <p className="text-sm md:text-[15px] font-medium text-[#52525B] mt-1">
                      {item.company}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedRole(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111318] border border-[#D4D4D8] rounded-md px-3.5 py-2 hover:border-[#111318] transition-colors duration-150 whitespace-nowrap shrink-0 w-fit cursor-pointer"
                  >
                    <span>{UI_COPY.experience.viewDetails[lang]}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
                  </button>
                </div>

                <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">
                  {item.highlights[lang].map((line) => (
                    <li key={line} className="text-sm text-[#3F3F46] leading-relaxed flex gap-2.5">
                      <span className="text-[#B45309] shrink-0" aria-hidden="true">
                        ·
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Role Summary Lightbox Modal */}
      {selectedRole && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="role-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111318]/60 backdrop-blur-xs"
          onClick={() => setSelectedRole(null)}
        >
          <div
            className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl max-w-2xl w-full p-6 md:p-8 shadow-xl max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E4E4E7]">
              <div>
                <p className="text-xs text-[#71717A] flex items-center gap-2 mb-1.5">
                  <span className="font-mono text-[#B45309] tabular-nums">{selectedRole.period}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedRole.location[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedRole.sectorLabel[lang]}</span>
                </p>
                <h3
                  id="role-modal-title"
                  className="font-display text-2xl font-bold text-[#111318] tracking-tight"
                >
                  {selectedRole.role[lang]}
                </h3>
                <p className="text-sm font-medium text-[#52525B] mt-1">{selectedRole.company}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRole(null)}
                aria-label={UI_COPY.experience.close[lang]}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#E4E4E7] text-[#111318] hover:bg-[#F1F2F4] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-5 text-[15px] text-[#3F3F46] leading-relaxed">
              {selectedRole.summary[lang]}
            </p>

            <ul className="mt-6 space-y-3 border-t border-[#E4E4E7] pt-5">
              {selectedRole.highlights[lang].map((line) => (
                <li key={line} className="text-sm text-[#3F3F46] leading-relaxed flex gap-3">
                  <span className="font-mono text-xs text-[#B45309] mt-0.5 shrink-0" aria-hidden="true">
                    —
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 pt-5 border-t border-[#E4E4E7] flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedRole(null)}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#111318] rounded-md hover:bg-[#27272A] transition-colors cursor-pointer"
              >
                {UI_COPY.experience.close[lang]}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
