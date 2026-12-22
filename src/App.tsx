import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { SkillsSection } from './components/SkillsSection';
import { WorkflowSection } from './components/WorkflowSection';
import { Language } from './data/profile';

export default function App() {
  const [lang, setLang] = useState<Language>('en');

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111318]">
      <Navbar lang={lang} />
      <main className="flex-1">
        <Hero lang={lang} onLanguageChange={setLang} />
        <WorkflowSection lang={lang} />
        <SkillsSection lang={lang} />
        <ExperienceSection lang={lang} />
        <CredentialsSection lang={lang} />
      </main>
      <ContactSection lang={lang} />
    </div>
  );
}
