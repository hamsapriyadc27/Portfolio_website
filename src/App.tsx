import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { CertificateModal } from './components/CertificateModal';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import {
  CERTIFICATES,
  PROJECTS,
  type CertificateItem,
  type ProjectItem,
} from './data/portfolio';

export default function App() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#06070A] text-[#F3F4F6]">
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main>
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <AboutSection onOpenResume={() => setResumeOpen(true)} />
          <SkillsSection />
          <ProjectsSection
            onSelectProject={(project) => setSelectedProject(project)}
          />
          <CertificatesSection
            onSelectCertificate={(certificate) =>
              setSelectedCertificate(certificate)
            }
          />
          <ContactSection onOpenResume={() => setResumeOpen(true)} />
        </main>

        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />

        <ProjectModal
          project={selectedProject}
          projects={PROJECTS}
          onClose={() => setSelectedProject(null)}
          onSelect={(project) => setSelectedProject(project)}
        />

        <CertificateModal
          certificate={selectedCertificate}
          certificates={CERTIFICATES}
          onClose={() => setSelectedCertificate(null)}
          onSelect={(certificate) => setSelectedCertificate(certificate)}
        />
      </div>
    </MotionConfig>
  );
}
