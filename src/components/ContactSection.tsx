import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, FileText, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="contact" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs tracking-wide text-[#60A5FA]">
                Contact
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F3F4F6] text-balance">
                Get in touch
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#A1A8B8]">
                Reach out directly by email, download my resume, or connect on
                GitHub and LinkedIn.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#1A1F2C] overflow-hidden rounded-2xl border border-[#1E2534] bg-[#0D1017]">
                {/* Email row with direct mailto + copy action */}
                <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-[#9CA3AF]">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-1 inline-flex items-center gap-2 font-display text-lg font-medium text-[#F3F4F6] transition-colors duration-150 hover:text-[#60A5FA] break-all"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                      {PROFILE.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-live="polite"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#1E2534] bg-[#080A0F] px-3.5 py-2 text-xs font-medium text-[#E5E7EB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
                          Copy email
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                    >
                      Send email
                    </a>
                  </div>
                </div>

                {/* Resume row with preview + download */}
                <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-[#9CA3AF]">Resume</p>
                    <p className="mt-1 inline-flex items-center gap-2 font-display text-lg font-medium text-[#F3F4F6]">
                      <FileText className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                      {PROFILE.resumeFileName}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={onOpenResume}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#1E2534] bg-[#080A0F] px-3.5 py-2 text-xs font-medium text-[#E5E7EB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                    >
                      Preview
                    </button>

                    <a
                      href={PROFILE.resumeUrl}
                      download={PROFILE.resumeFileName}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#1E2534] bg-[#080A0F] px-3.5 py-2 text-xs font-medium text-[#60A5FA] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B82F6] hover:text-[#93C5FD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Download PDF
                    </a>
                  </div>
                </div>

                {/* GitHub row */}
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[76px] items-center justify-between gap-4 p-6 transition-colors duration-150 hover:bg-[#111520]"
                >
                  <div>
                    <p className="font-mono text-xs text-[#9CA3AF]">GitHub</p>
                    <p className="mt-1 font-display text-lg font-medium text-[#F3F4F6] group-hover:text-[#60A5FA] transition-colors duration-150">
                      github.com/{PROFILE.githubHandle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#9CA3AF] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                </a>

                {/* LinkedIn row */}
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[76px] items-center justify-between gap-4 p-6 transition-colors duration-150 hover:bg-[#111520]"
                >
                  <div>
                    <p className="font-mono text-xs text-[#9CA3AF]">LinkedIn</p>
                    <p className="mt-1 font-display text-lg font-medium text-[#F3F4F6] group-hover:text-[#60A5FA] transition-colors duration-150">
                      linkedin.com/in/{PROFILE.linkedinHandle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#9CA3AF] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#1A1F2C] py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-xs text-[#9CA3AF] sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>
            {PROFILE.name}
            <span aria-hidden="true" className="mx-2 text-[#4B5563]">
              ·
            </span>
            {PROFILE.location}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onOpenResume}
              className="transition-colors duration-150 hover:text-[#F3F4F6]"
            >
              Resume
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-[#F3F4F6]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-[#F3F4F6]"
            >
              LinkedIn
            </a>
            <a
              href="#top"
              className="transition-colors duration-150 hover:text-[#F3F4F6]"
            >
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
