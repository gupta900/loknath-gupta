import { useState } from 'react';
import { ArrowDownRight, Download, User } from 'lucide-react';
import { Language, PROFILE, UI_COPY } from '../data/profile';

interface HeroProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export function Hero({ lang, onLanguageChange }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-[#FAFAFA] border-b border-[#E4E4E7]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-10 pb-12 md:pt-14 md:pb-16">
        {/* Split-screen editorial hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
                <p className="text-xs md:text-sm font-medium text-[#B45309] tracking-wide">
                  {UI_COPY.hero.kicker[lang]}
                </p>

                {/* Functional language segmented switch inside Hero, not Header */}
                <div
                  role="group"
                  aria-label="Language switch"
                  className="inline-flex items-center p-1 bg-[#F1F2F4] rounded-md border border-[#E4E4E7]"
                >
                  <button
                    type="button"
                    onClick={() => onLanguageChange('en')}
                    className={`px-3 py-1 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === 'en'
                        ? 'bg-[#FFFFFF] text-[#111318] shadow-xs'
                        : 'text-[#52525B] hover:text-[#111318]'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => onLanguageChange('hi')}
                    className={`px-3 py-1 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === 'hi'
                        ? 'bg-[#FFFFFF] text-[#111318] shadow-xs'
                        : 'text-[#52525B] hover:text-[#111318]'
                    }`}
                  >
                    हिंदी
                  </button>
                </div>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-[#111318] leading-[1.06] max-w-[18ch]"
                style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)', textWrap: 'balance' }}
              >
                {UI_COPY.hero.headline[lang]}
              </h1>

              <p className="mt-6 text-base md:text-[17px] leading-[1.68] text-[#52525B] max-w-[60ch]">
                {UI_COPY.hero.summary[lang]}
              </p>
            </div>

            <div className="mt-9 pt-7 border-t border-[#E4E4E7] flex flex-wrap items-center gap-4">
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvFileName}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#111318] rounded-md hover:bg-[#27272A] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{UI_COPY.hero.primaryCta[lang]}</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#111318] bg-[#FFFFFF] border border-[#D4D4D8] rounded-md hover:border-[#111318] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
              >
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
                <ArrowDownRight className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
              </a>

              <span className="font-mono text-xs text-[#52525B] tabular-nums ml-auto hidden sm:inline whitespace-nowrap">
                {PROFILE.phoneDisplay}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 min-h-[340px] lg:min-h-0 bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl overflow-hidden flex flex-col">
              <div className="relative flex-1 bg-[#FFFFFF] flex items-end justify-center overflow-hidden">
                {!imgError ? (
                  <img
                    src={PROFILE.portraitPath}
                    alt={`${PROFILE.name} — Warehouse Supervisor and Forklift Operator`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top max-h-[460px] lg:max-h-none"
                  />
                ) : (
                  <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center bg-[#F1F2F4] text-[#52525B] p-8 text-center">
                    <User className="w-16 h-16 mb-3 text-[#71717A]" strokeWidth={1.25} />
                    <p className="font-display text-xl font-semibold text-[#111318]">{PROFILE.name}</p>
                    <p className="text-xs text-[#52525B] mt-1">{UI_COPY.hero.kicker[lang]}</p>
                  </div>
                )}
              </div>

              <div className="px-5 py-3.5 bg-[#FAFAFA] border-t border-[#E4E4E7] flex flex-col gap-0.5">
                <p className="font-display text-sm font-semibold text-[#111318]">{PROFILE.name}</p>
                <p className="text-xs text-[#52525B]">{UI_COPY.hero.portraitCaption[lang]}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column metrics strip directly below Hero Split */}
        <div className="mt-12 pt-8 border-t border-[#E4E4E7] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {UI_COPY.hero.stats.map((stat) => (
            <div key={stat.value} className="flex flex-col gap-1.5">
              <span className="font-mono text-2xl md:text-[26px] font-medium text-[#111318] tracking-tight tabular-nums">
                {stat.value}
              </span>
              <span className="text-sm text-[#52525B] leading-snug">{stat.label[lang]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle architectural marquee divider */}
      <div className="bg-[#111318] text-[#F4F4F5] py-3.5 overflow-hidden border-t border-[#27272A]">
        <div className="marquee-track">
          {[...UI_COPY.marquee[lang], ...UI_COPY.marquee[lang]].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center shrink-0">
              <span className="text-xs md:text-sm font-medium tracking-wide px-6 whitespace-nowrap">
                {item}
              </span>
              <span className="text-[#F59E0B] text-xs select-none" aria-hidden="true">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
