import { useState } from 'react';
import { Language, SKILLS, UI_COPY } from '../data/profile';

interface SkillsSectionProps {
  lang: Language;
}

type SkillFilter = 'all' | 'forklift' | 'inventory' | 'leadership';

export function SkillsSection({ lang }: SkillsSectionProps) {
  const [filter, setFilter] = useState<SkillFilter>('all');

  const visibleSkills = filter === 'all' ? SKILLS : SKILLS.filter((item) => item.category === filter);

  const filterKeys: SkillFilter[] = ['all', 'forklift', 'inventory', 'leadership'];

  return (
    <section id="skills" className="bg-[#FAFAFA] border-b border-[#E4E4E7]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#B45309] mb-2">{UI_COPY.skills.kicker[lang]}</p>
            <h2
              className="font-display font-bold tracking-tight text-[#111318] max-w-[24ch]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              {UI_COPY.skills.heading[lang]}
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter core capabilities"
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
                  {UI_COPY.skills.filters[key][lang]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleSkills.map((skill) => (
            <article
              key={skill.index}
              className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-[#A1A1AA] transition-colors duration-150"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#71717A] mb-3">
                  <span className="font-mono text-[#B45309] tabular-nums">{skill.index}.</span>
                  <span aria-hidden="true">·</span>
                  <span>{skill.categoryLabel[lang]}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#111318] tracking-tight leading-snug">
                  {skill.title[lang]}
                </h3>
                <p className="mt-2.5 text-sm text-[#52525B] leading-relaxed">
                  {skill.description[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
