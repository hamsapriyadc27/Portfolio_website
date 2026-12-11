import { ArrowDownRight, FileText } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolio';

interface AboutSectionProps {
  onOpenResume: () => void;
}

export function AboutSection({ onOpenResume }: AboutSectionProps) {
  return (
    <section id="about" className="border-b border-[#1A1F2C] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left: About Me */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs tracking-wide text-[#60A5FA]">
              About
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F3F4F6] text-balance">
              Turning ideas into working projects
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#A1A8B8]">
              <p>{PROFILE.intro}</p>
              <p>
                My work spans hands-free eye tracking with OpenCV and MediaPipe,
                AI-assisted resume evaluation, hackathon prototypes logging
                decisions on the Shardeum blockchain, interactive web
                applications, and ESP32-based soil-moisture irrigation presented
                at a university expo.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#1A1F2C] pt-6 text-sm">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 font-medium text-[#E5E7EB] transition-colors duration-150 hover:text-[#60A5FA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
              >
                <FileText className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                View resume
              </button>
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 font-medium text-[#9CA3AF] transition-colors duration-150 hover:text-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
              >
                Browse all projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#certificates"
                className="inline-flex items-center gap-1.5 font-medium text-[#9CA3AF] transition-colors duration-150 hover:text-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
              >
                View certificates
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Education */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#1E2534] bg-[#0D1017] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1A1F2C] pb-4">
                <span className="font-mono text-xs text-[#60A5FA]">Education</span>
                <span className="font-mono text-xs text-[#9CA3AF]">{EDUCATION.year}</span>
              </div>

              <h3 className="mt-5 font-display text-xl sm:text-2xl font-semibold leading-snug text-[#F3F4F6] text-balance">
                {EDUCATION.degree}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#D1D5DB]">
                {EDUCATION.institution}
              </p>

              <ul className="mt-6 divide-y divide-[#1A1F2C] border-t border-[#1A1F2C]">
                {EDUCATION.highlights.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-4 py-3.5 text-sm leading-relaxed text-[#9CA3AF]"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#60A5FA] shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
