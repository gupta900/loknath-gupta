import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Mail, MessageSquare, Phone } from 'lucide-react';
import { Language, PROFILE, UI_COPY } from '../data/profile';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | 'message' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [company, setCompany] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [notes, setNotes] = useState('');

  const handleCopy = async (value: string, field: 'phone' | 'email' | 'message') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored cleanly when clipboard API is unavailable
    }
  };

  const composedMessage =
    lang === 'en'
      ? `Hello Loknath Gupta,\n\nI am ${senderName || '[Your Name]'}${company ? ` from ${company}` : ''}.\nWe would like to discuss an opportunity for ${roleTitle || 'Warehouse Supervisor / Forklift Operator'}.\n\n${notes || 'Please share your availability and expected terms.'}\n\nThank you.`
      : `नमस्ते लोकनाथ गुप्ता जी,\n\nमैं ${senderName || '[आपका नाम]'}${company ? ` (${company})` : ''}।\nहम ${roleTitle || 'वेयरहाउस सुपरवाइज़र / फोर्कलिफ्ट ऑपरेटर'} पद के बारे में बात करना चाहते हैं।\n\n${notes || 'कृपया अपनी उपलब्धता बताएं।'}\n\nधन्यवाद।`;

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Hiring Inquiry: ${roleTitle || 'Warehouse Supervisor / Forklift Operator'}`
  )}&body=${encodeURIComponent(composedMessage)}`;

  const whatsappHref = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(composedMessage)}`;

  return (
    <footer id="contact" className="bg-[#111318] text-[#FAFAFA]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-16 pb-12 md:pt-24 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: Direct Channels */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#F59E0B] mb-2">
              {UI_COPY.contact.kicker[lang]}
            </p>
            <h2
              className="font-display font-bold tracking-tight text-[#FFFFFF] max-w-[20ch]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
            >
              {UI_COPY.contact.heading[lang]}
            </h2>
            <p className="mt-4 text-sm md:text-[15px] text-[#D4D4D8] leading-relaxed max-w-[50ch]">
              {UI_COPY.contact.lead[lang]}
            </p>

            <div className="mt-9 border-t border-[#27272A]">
              {/* Phone row */}
              <div className="py-4 border-b border-[#27272A] flex items-center justify-between gap-4">
                <a
                  href={`tel:${PROFILE.phoneRaw}`}
                  className="flex items-center gap-3 text-[#FFFFFF] hover:text-[#F59E0B] transition-colors min-w-0"
                >
                  <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                  <span className="font-mono text-sm md:text-base tabular-nums truncate">
                    {PROFILE.phoneDisplay}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phoneDisplay, 'phone')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D8] hover:text-[#FFFFFF] px-3 py-1.5 rounded border border-[#3F3F46] hover:border-[#71717A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>{lang === 'en' ? 'Copied' : 'कॉपी हुआ'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Copy' : 'कॉपी'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Email row */}
              <div className="py-4 border-b border-[#27272A] flex items-center justify-between gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-[#FFFFFF] hover:text-[#F59E0B] transition-colors min-w-0"
                >
                  <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                  <span className="text-sm md:text-base truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D8] hover:text-[#FFFFFF] px-3 py-1.5 rounded border border-[#3F3F46] hover:border-[#71717A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>{lang === 'en' ? 'Copied' : 'कॉपी हुआ'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Copy' : 'कॉपी'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn & Previous Portfolio */}
              <div className="py-4 border-b border-[#27272A] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#D4D4D8] hover:text-[#F59E0B] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#D4D4D8] hover:text-[#F59E0B] transition-colors"
                >
                  <span>{PROFILE.portfolioDisplay}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.cvPath}
                  download={PROFILE.cvFileName}
                  className="inline-flex items-center gap-1.5 text-[#F59E0B] hover:underline font-medium"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{UI_COPY.nav.downloadCv[lang]}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Zero-backend Hiring Inquiry Composer */}
          <div className="lg:col-span-6 bg-[#181B22] border border-[#27272A] rounded-xl p-6 md:p-8">
            <h3 className="font-display text-xl font-bold text-[#FFFFFF]">
              {UI_COPY.contact.formTitle[lang]}
            </h3>
            <p className="text-xs md:text-sm text-[#A1A1AA] mt-1.5 leading-relaxed">
              {UI_COPY.contact.formSub[lang]}
            </p>

            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inquiry-name" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                    {lang === 'en' ? 'Your Name' : 'आपका नाम'}
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g. Rajesh Sharma' : 'जैसे: राजेश शर्मा'}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#111318] border border-[#3F3F46] rounded-md text-[#FFFFFF] placeholder:text-[#71717A] focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>
                <div>
                  <label htmlFor="inquiry-company" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                    {lang === 'en' ? 'Company / Location' : 'कंपनी / शहर'}
                  </label>
                  <input
                    id="inquiry-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g. ABC Logistics, Dubai' : 'जैसे: ABC लॉजिस्टिक्स'}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#111318] border border-[#3F3F46] rounded-md text-[#FFFFFF] placeholder:text-[#71717A] focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inquiry-role" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  {lang === 'en' ? 'Role / Position' : 'पद का नाम'}
                </label>
                <input
                  id="inquiry-role"
                  type="text"
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  placeholder="Warehouse Supervisor / Forklift Operator"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#111318] border border-[#3F3F46] rounded-md text-[#FFFFFF] placeholder:text-[#71717A] focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div>
                <label htmlFor="inquiry-notes" className="block text-xs font-medium text-[#D4D4D8] mb-1.5">
                  {lang === 'en' ? 'Message' : 'संदेश'}
                </label>
                <textarea
                  id="inquiry-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Shift details, interview time, or joining timeline...'
                      : 'इंटरव्यू समय, शिफ्ट या जॉइनिंग जानकारी...'
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-[#111318] border border-[#3F3F46] rounded-md text-[#FFFFFF] placeholder:text-[#71717A] focus:outline-none focus:border-[#F59E0B] resize-none"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#111318] bg-[#F59E0B] rounded-md hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_COPY.contact.sendWhatsapp[lang]}</span>
                </a>

                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#27272A] border border-[#3F3F46] rounded-md hover:border-[#71717A] transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_COPY.contact.sendEmail[lang]}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(composedMessage, 'message')}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#D4D4D8] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'message' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>{lang === 'en' ? 'Copied' : 'कॉपी हुआ'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{UI_COPY.contact.copyMessage[lang]}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet minimal footer */}
        <div className="mt-16 pt-6 border-t border-[#27272A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.baseLocation[lang]} ·{' '}
            {PROFILE.nationality[lang]}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:text-[#FFFFFF] transition-colors whitespace-nowrap">
              {UI_COPY.nav.about[lang]}
            </a>
            <a href="#skills" className="hover:text-[#FFFFFF] transition-colors whitespace-nowrap">
              {UI_COPY.nav.skills[lang]}
            </a>
            <a href="#experience" className="hover:text-[#FFFFFF] transition-colors whitespace-nowrap">
              {UI_COPY.nav.experience[lang]}
            </a>
            <a href="#credentials" className="hover:text-[#FFFFFF] transition-colors whitespace-nowrap">
              {UI_COPY.nav.credentials[lang]}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
