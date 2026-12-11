import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  FileText,
  Mail,
  User,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#1A1F2C] py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural background grid & restrained top illumination */}
      <div
        aria-hidden="true"
        className="hero-grid-surface pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#2563EB]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Column: Typography Hierarchy & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="font-mono text-xs sm:text-sm tracking-wide text-[#60A5FA]">
                {PROFILE.headline}
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold leading-[1.03] tracking-tight text-[#F3F4F6] text-balance">
                {PROFILE.name}
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#A1A8B8]">
                {PROFILE.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#1A1F2C] pt-6 text-xs sm:text-sm text-[#9CA3AF]">
                <span className="text-[#E5E7EB]">B.Tech CSE (AI &amp; ML)</span>
                <span aria-hidden="true" className="text-[#4B5563]">
                  ·
                </span>
                <span>Second Year</span>
                <span aria-hidden="true" className="text-[#4B5563]">
                  ·
                </span>
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#2C3A57] bg-[#0F1420] px-5 py-3 text-sm font-medium text-[#F3F4F6] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B82F6] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                <FileText className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                View Resume
              </button>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#1E2534] bg-[#0D1017] px-4 py-3 text-sm font-medium text-[#D1D5DB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B82F6] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                <Download className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
                Download PDF
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#9CA3AF]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 font-medium text-[#D1D5DB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#60A5FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 font-medium text-[#D1D5DB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#60A5FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[#D1D5DB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#60A5FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
              >
                <Mail className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
                {PROFILE.email}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
          >
            <div className="overflow-hidden rounded-2xl border border-[#1E2534] bg-[#0D1017] p-3">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl border border-[#1A1F2C] bg-[#090B10]">
                {!portraitError ? (
                  <img
                    src={PROFILE.portraitUrl}
                    alt={`Portrait of ${PROFILE.name}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <User className="h-12 w-12 text-[#60A5FA]" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold text-[#F3F4F6]">
                      {PROFILE.name}
                    </p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#06070A]/75 via-[#06070A]/25 to-transparent"
                />
              </div>

              <div className="flex items-center justify-between gap-4 px-2 pt-3.5 pb-1 text-xs">
                <span className="font-medium text-[#E5E7EB] truncate">
                  {PROFILE.name}
                </span>
                <span className="font-mono text-[#9CA3AF] truncate">
                  REVA University · Bengaluru
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
