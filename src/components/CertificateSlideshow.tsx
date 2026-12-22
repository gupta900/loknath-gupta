import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { CredentialItem, Language, PROFILE, UI_COPY } from '../data/profile';

interface CertificateSlideshowProps {
  lang: Language;
  credentials: CredentialItem[];
}

interface CustomCertificate {
  id: string;
  title: string;
  institution: string;
  year: string;
  imageUrl: string;
}

interface SlideItem {
  id: string;
  year: string;
  title: string;
  institution: string;
  categoryLabel: string;
  imageUrl?: string;
  isCustom?: boolean;
}

const STORAGE_SCANS_KEY = 'loknath_cert_scans_v1';
const STORAGE_CUSTOM_KEY = 'loknath_cert_custom_v1';

export function CertificateSlideshow({ lang, credentials }: CertificateSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [scanMap, setScanMap] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SCANS_KEY);
      return saved ? (JSON.parse(saved) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });
  const [customCerts, setCustomCerts] = useState<CustomCertificate[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CUSTOM_KEY);
      return saved ? (JSON.parse(saved) as CustomCertificate[]) : [];
    } catch {
      return [];
    }
  });
  const [storageNotice, setStorageNotice] = useState<string | null>(null);

  const attachInputRef = useRef<HTMLInputElement>(null);
  const addNewInputRef = useRef<HTMLInputElement>(null);

  const slides = useMemo<SlideItem[]>(() => {
    const baseSlides: SlideItem[] = credentials.map((item) => {
      const id = `${item.year}-${item.title}`;
      return {
        id,
        year: item.year,
        title: item.title,
        institution: item.institution,
        categoryLabel: item.categoryLabel[lang],
        imageUrl: scanMap[id],
      };
    });

    const addedSlides: SlideItem[] = customCerts.map((c) => ({
      id: c.id,
      year: c.year,
      title: c.title,
      institution: c.institution,
      categoryLabel: lang === 'en' ? 'Uploaded Certificate' : 'अपलोड प्रमाण-पत्र',
      imageUrl: c.imageUrl,
      isCustom: true,
    }));

    return [...addedSlides, ...baseSlides];
  }, [credentials, customCerts, lang, scanMap]);

  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;
  const activeSlide = slides[safeIndex];

  useEffect(() => {
    if (!isPlaying || lightboxOpen || slides.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isPlaying, lightboxOpen, slides.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % slides.length);
      if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, slides.length]);

  const persistScans = (next: Record<string, string>) => {
    setScanMap(next);
    try {
      localStorage.setItem(STORAGE_SCANS_KEY, JSON.stringify(next));
      setStorageNotice(null);
    } catch {
      setStorageNotice(
        lang === 'en'
          ? 'Browser storage is full; preview will remain until refresh.'
          : 'ब्राउज़र स्टोरेज भर गया है; रीफ्रेश तक फोटो दिखेगी।'
      );
    }
  };

  const persistCustom = (next: CustomCertificate[]) => {
    setCustomCerts(next);
    try {
      localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(next));
      setStorageNotice(null);
    } catch {
      setStorageNotice(
        lang === 'en'
          ? 'Browser storage is full; preview will remain until refresh.'
          : 'ब्राउज़र स्टोरेज भर गया है; रीफ्रेश तक फोटो दिखेगी।'
      );
    }
  };

  const readImageFile = (file: File, onLoaded: (dataUrl: string) => void) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoaded(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAttachScan = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !activeSlide) return;

    readImageFile(file, (dataUrl) => {
      if (activeSlide.isCustom) {
        const next = customCerts.map((c) =>
          c.id === activeSlide.id ? { ...c, imageUrl: dataUrl } : c
        );
        persistCustom(next);
      } else {
        persistScans({ ...scanMap, [activeSlide.id]: dataUrl });
      }
    });
  };

  const handleAddCustomCertificates = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;

    files.forEach((file, i) => {
      readImageFile(file, (dataUrl) => {
        const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim();
        const item: CustomCertificate = {
          id: `custom-${Date.now()}-${i}`,
          title: cleanTitle || (lang === 'en' ? 'Certificate' : 'प्रमाण-पत्र'),
          institution: PROFILE.name,
          year: String(new Date().getFullYear()),
          imageUrl: dataUrl,
        };
        setCustomCerts((prev) => {
          const next = [item, ...prev];
          try {
            localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(next));
            setStorageNotice(null);
          } catch {
            setStorageNotice(
              lang === 'en'
                ? 'Browser storage is full; preview will remain until refresh.'
                : 'ब्राउज़र स्टोरेज भर गया है; रीफ्रेश तक फोटो दिखेगी।'
            );
          }
          return next;
        });
        setActiveIndex(0);
      });
    });
  };

  const handleRemovePhoto = () => {
    if (!activeSlide) return;
    if (activeSlide.isCustom) {
      const next = customCerts.filter((c) => c.id !== activeSlide.id);
      persistCustom(next);
      setActiveIndex(0);
    } else {
      const next = { ...scanMap };
      delete next[activeSlide.id];
      persistScans(next);
    }
  };

  const goPrev = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  if (!activeSlide) return null;

  const t = UI_COPY.credentials.slideshow;

  return (
    <div className="mb-12">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <h3 className="font-display text-lg font-bold text-[#111318]">{t.title[lang]}</h3>
          <span className="font-mono text-xs text-[#71717A] tabular-nums">
            {String(safeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-[#D4D4D8] bg-[#FFFFFF] text-[#111318] hover:border-[#111318] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? t.pause[lang] : t.play[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => attachInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-[#D4D4D8] bg-[#FFFFFF] text-[#111318] hover:border-[#111318] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#B45309]" />
            <span>{t.addScan[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => addNewInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[#111318] text-[#FFFFFF] hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.addCustom[lang]}</span>
          </button>

          <input
            ref={attachInputRef}
            type="file"
            accept="image/*"
            onChange={handleAttachScan}
            className="hidden"
          />
          <input
            ref={addNewInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleAddCustomCertificates}
            className="hidden"
          />
        </div>
      </div>

      {/* Main Slideshow Stage */}
      <div className="bg-[#FFFFFF] border border-[#E4E4E7] rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Visual Certificate Frame */}
          <div className="lg:col-span-8 relative bg-[#F4F4F5] min-h-[300px] sm:min-h-[380px] flex items-center justify-center p-5 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E4E4E7]">
            {activeSlide.imageUrl ? (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="w-full h-full flex items-center justify-center cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706]"
                aria-label={t.viewLarge[lang]}
              >
                <img
                  src={activeSlide.imageUrl}
                  alt={activeSlide.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[360px] w-auto max-w-full object-contain rounded shadow-sm border border-[#E4E4E7] bg-[#FFFFFF]"
                />
              </button>
            ) : (
              /* Clean Typographic Certificate Specimen (no fake stamps/signatures/IDs) */
              <div className="w-full max-w-[540px] aspect-[16/10] bg-[#FFFFFF] border border-[#D4D4D8] rounded-md p-2 flex">
                <div className="flex-1 border border-[#E4E4E7] rounded-sm px-6 py-7 sm:px-10 sm:py-8 flex flex-col justify-between text-center">
                  <div className="flex items-center justify-center gap-2 text-xs text-[#71717A]">
                    <span className="font-mono text-[#B45309] tabular-nums">{activeSlide.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSlide.categoryLabel}</span>
                  </div>

                  <div className="my-2">
                    <p className="text-[11px] text-[#71717A] tracking-wide mb-2">
                      {t.recordSummary[lang]}
                    </p>
                    <h4
                      className="font-display font-bold text-[#111318] tracking-tight leading-tight"
                      style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.75rem)', textWrap: 'balance' }}
                    >
                      {activeSlide.title}
                    </h4>
                  </div>

                  <div className="pt-4 border-t border-[#E4E4E7] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#52525B]">
                    <span>
                      {t.awardedTo[lang]}:{' '}
                      <strong className="font-semibold text-[#111318]">{PROFILE.name}</strong>
                    </span>
                    <span className="truncate max-w-[260px]">
                      {t.issuedBy[lang]}:{' '}
                      <strong className="font-semibold text-[#111318]">{activeSlide.institution}</strong>
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Prev / Next Controls */}
            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={t.prev[lang]}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-md bg-[#FFFFFF]/95 border border-[#D4D4D8] text-[#111318] hover:border-[#111318] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={t.next[lang]}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-md bg-[#FFFFFF]/95 border border-[#D4D4D8] text-[#111318] hover:border-[#111318] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Slide Metadata Panel */}
          <div className="lg:col-span-4 p-6 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#71717A] mb-2">
                <span className="font-mono text-[#B45309] tabular-nums">{activeSlide.year}</span>
                <span aria-hidden="true">·</span>
                <span>{activeSlide.categoryLabel}</span>
              </div>
              <h4 className="font-display text-xl font-bold text-[#111318] leading-snug">
                {activeSlide.title}
              </h4>
              <p className="text-sm text-[#52525B] mt-2 leading-relaxed">
                {activeSlide.institution}
              </p>

              <p className="text-xs text-[#71717A] mt-5 leading-relaxed">{t.scanHint[lang]}</p>
              {storageNotice && (
                <p className="text-xs text-[#B45309] mt-2 leading-relaxed">{storageNotice}</p>
              )}
            </div>

            <div className="pt-4 border-t border-[#E4E4E7] flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md border border-[#D4D4D8] text-[#111318] hover:border-[#111318] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#B45309]" />
                <span>{t.viewLarge[lang]}</span>
              </button>

              {(activeSlide.imageUrl || activeSlide.isCustom) && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border border-[#E4E4E7] text-[#52525B] hover:text-[#111318] hover:border-[#A1A1AA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{t.removeScan[lang]}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Thumbnail Selector Strip */}
        <div className="border-t border-[#E4E4E7] bg-[#FAFAFA] px-4 py-3 overflow-x-auto">
          <div className="flex items-stretch gap-2 w-max min-w-full">
            {slides.map((slide, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveIndex(idx);
                  }}
                  className={`text-left px-3 py-2 rounded-md border transition-colors shrink-0 max-w-[190px] cursor-pointer ${
                    active
                      ? 'bg-[#111318] border-[#111318] text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] border-[#E4E4E7] text-[#111318] hover:border-[#A1A1AA]'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums block ${
                      active ? 'text-[#F59E0B]' : 'text-[#71717A]'
                    }`}
                  >
                    {slide.year}
                  </span>
                  <span className="text-xs font-semibold block truncate mt-0.5">{slide.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeSlide.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-[#111318]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#FFFFFF] rounded-xl p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-xs text-[#71717A] flex items-center gap-2">
                  <span className="font-mono text-[#B45309] tabular-nums">{activeSlide.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeSlide.categoryLabel}</span>
                </p>
                <h4 className="font-display text-xl sm:text-2xl font-bold text-[#111318] mt-1">
                  {activeSlide.title}
                </h4>
                <p className="text-sm text-[#52525B] mt-0.5">{activeSlide.institution}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={UI_COPY.experience.close[lang]}
                className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#E4E4E7] text-[#111318] hover:bg-[#F1F2F4] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#F4F4F5] rounded-lg p-4 sm:p-8 flex items-center justify-center min-h-[280px] max-h-[65vh] overflow-auto">
              {activeSlide.imageUrl ? (
                <img
                  src={activeSlide.imageUrl}
                  alt={activeSlide.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[56vh] w-auto max-w-full object-contain rounded"
                />
              ) : (
                <div className="w-full max-w-[640px] aspect-[16/10] bg-[#FFFFFF] border border-[#D4D4D8] rounded-md p-2.5 flex">
                  <div className="flex-1 border border-[#E4E4E7] rounded-sm px-8 py-10 flex flex-col justify-between text-center">
                    <span className="font-mono text-xs text-[#B45309] tabular-nums">
                      {activeSlide.year} · {activeSlide.categoryLabel}
                    </span>
                    <div>
                      <p className="text-xs text-[#71717A] mb-2">{t.recordSummary[lang]}</p>
                      <h5 className="font-display text-2xl sm:text-3xl font-bold text-[#111318] leading-tight">
                        {activeSlide.title}
                      </h5>
                    </div>
                    <div className="pt-5 border-t border-[#E4E4E7] flex flex-col sm:flex-row justify-between gap-2 text-sm text-[#52525B]">
                      <span>
                        {t.awardedTo[lang]}:{' '}
                        <strong className="font-semibold text-[#111318]">{PROFILE.name}</strong>
                      </span>
                      <span>
                        {t.issuedBy[lang]}:{' '}
                        <strong className="font-semibold text-[#111318]">
                          {activeSlide.institution}
                        </strong>
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {slides.length > 1 && (
              <div className="mt-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md border border-[#D4D4D8] text-[#111318] hover:border-[#111318] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Previous' : 'पिछला'}</span>
                </button>
                <span className="font-mono text-xs text-[#71717A] tabular-nums">
                  {String(safeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md border border-[#D4D4D8] text-[#111318] hover:border-[#111318] cursor-pointer"
                >
                  <span>{lang === 'en' ? 'Next' : 'अगला'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
