import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { CertificateModal } from './components/CertificateModal';
import { CERTIFICATES, type CertificateItem } from './data/portfolio';

export default function App() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);

  return (
    <div className="min-h-screen bg-[#08090C] text-[#F3F4F6]">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificatesSection
          onSelectCertificate={(certificate) =>
            setSelectedCertificate(certificate)
          }
        />
        <ContactSection />
      </main>

      <CertificateModal
        certificate={selectedCertificate}
        certificates={CERTIFICATES}
        onClose={() => setSelectedCertificate(null)}
        onSelect={(certificate) => setSelectedCertificate(certificate)}
      />
    </div>
  );
}
