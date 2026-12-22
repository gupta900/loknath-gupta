import { useState } from 'react';
import { CREDENTIALS, Language, PROFILE, UI_COPY } from '../data/profile';
import { CertificateSlideshow } from './CertificateSlideshow';

interface CredentialsSectionProps {
  lang: Language;
}

type CredentialFilter = 'all' | 'technical' | 'management' | 'degree';

export function CredentialsSection({ lang }: CredentialsSectionProps) {
  const [filter, setFilter] = useState<CredentialFilter>('all');

  const visibleItems =
    filter === 'all' ? CREDENTIALS : CREDENTIALS.filter((item) => item.category === filter);

  const filterKeys: CredentialFilter[] = ['all', 'technical', 'management', 'degree'];

  return (
    <section id="credentials" className="bg-[#FAFAFA] border-b border-[#E4E4E7]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#B45309] mb-2">
              {UI_COPY.credentials.kicker[lang]}
            </p>
            <h2
              className="font-display font-bold tracking-tight text-[#111318] max-w-[26ch]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              {UI_COPY.credentials.heading[lang]}
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter education and certifications"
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
                  {UI_COPY.credentials.filters[key][lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Certificate Slideshow */}
        <CertificateSlideshow lang={lang} credentials={visibleItems} />

        {/* 2-column hairline ledger */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#E4E4E7]">
          {visibleItems.map((item, idx) => (
            <div
              key={`${item.year}-${item.title}`}
              className={`py-5 border-b border-[#E4E4E7] flex items-start gap-5 ${
                idx % 2 === 1 ? 'md:pl-8 md:border-l' : 'md:pr-8'
              }`}
            >
              <span className="font-mono text-xs md:text-[13px] font-medium text-[#B45309] tabular-nums w-24 shrink-0 pt-0.5">
                {item.year}
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-[15px] md:text-base font-bold text-[#111318] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-[#52525B] mt-1">
                  {item.institution}
                  <span className="mx-1.5 text-[#A1A1AA]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#71717A]">{item.categoryLabel[lang]}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Languages & Personal Profile strip */}
        <div className="mt-12 bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-bold text-[#111318]">
              {UI_COPY.credentials.languagesTitle[lang]}
            </h3>
            <p className="text-xs text-[#52525B] mt-1">
              {lang === 'en'
                ? 'Verified directly from resume records.'
                : 'रिज़्यूमे विवरण के अनुसार सत्यापित जानकारी।'}
            </p>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-5">
            <div>
              <p className="text-xs text-[#71717A]">{lang === 'en' ? 'Hindi' : 'हिंदी'}</p>
              <p className="text-sm font-semibold text-[#111318] mt-1">
                {lang === 'en' ? 'Native' : 'मातृभाषा'}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#71717A]">{lang === 'en' ? 'English' : 'अंग्रेज़ी'}</p>
              <p className="text-sm font-semibold text-[#111318] mt-1">
                {lang === 'en' ? 'Proficient' : 'दक्ष'}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#71717A]">{lang === 'en' ? 'German' : 'जर्मन'}</p>
              <p className="text-sm font-semibold text-[#111318] mt-1">A1 / Beginner</p>
            </div>
            <div>
              <p className="text-xs text-[#71717A]">
                {lang === 'en' ? 'Date of Birth' : 'जन्म तिथि'}
              </p>
              <p className="font-mono text-sm font-medium text-[#111318] mt-1 tabular-nums">
                {PROFILE.dob}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
