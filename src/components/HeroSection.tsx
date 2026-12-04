import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function HeroSection() {
  return (
    <section
      id="top"
      className="border-b border-[#1D2230] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Primary Typography & Actions */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-xs sm:text-sm tracking-wide text-[#60A5FA]">
                {PROFILE.headline}
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-[#F3F4F6] text-balance">
                {PROFILE.name}
              </h1>

              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#9CA3AF]">
                {PROFILE.intro}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#1D2230] bg-[#10131A] px-5 py-3 text-sm font-medium text-[#E5E7EB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B82F6] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#1D2230] bg-[#10131A] px-5 py-3 text-sm font-medium text-[#E5E7EB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B82F6] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#9CA3AF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email
              </a>
            </div>
          </div>

          {/* Right Column: Factual Profile Summary Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#1D2230] bg-[#10131A] p-6 sm:p-8">
              <div className="space-y-5">
                <div className="border-b border-[#1D2230] pb-4">
                  <p className="text-xs font-medium text-[#9CA3AF]">Academic Track</p>
                  <p className="mt-1 font-display text-lg font-semibold text-[#F3F4F6]">
                    B.Tech CSE (AI &amp; ML)
                  </p>
                  <p className="mt-0.5 text-sm text-[#9CA3AF]">
                    REVA University, Bengaluru · Second Year
                  </p>
                </div>

                <div className="border-b border-[#1D2230] pb-4">
                  <p className="text-xs font-medium text-[#9CA3AF]">Areas of Build</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E5E7EB]">
                    Computer Vision · Blockchain · IoT · Web Applications
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#9CA3AF]">Featured Projects</p>
                  <div className="mt-2 space-y-2.5">
                    <a
                      href="#projects"
                      className="group flex items-baseline justify-between gap-4 text-sm text-[#E5E7EB] transition-colors duration-150 hover:text-[#60A5FA]"
                    >
                      <span className="font-medium">FundSpark: Crowdfunding Platform</span>
                      <span className="font-mono text-xs text-[#9CA3AF] shrink-0">Web</span>
                    </a>
                    <a
                      href="#projects"
                      className="group flex items-baseline justify-between gap-4 text-sm text-[#E5E7EB] transition-colors duration-150 hover:text-[#60A5FA]"
                    >
                      <span className="font-medium">EyeGaze Mouse</span>
                      <span className="font-mono text-xs text-[#9CA3AF] shrink-0">AI · CV</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[#1D2230] pt-4 flex items-center justify-between gap-4 text-xs text-[#9CA3AF]">
                <span>{PROFILE.location}</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-[#E5E7EB] hover:text-[#60A5FA] transition-colors duration-150 truncate"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
