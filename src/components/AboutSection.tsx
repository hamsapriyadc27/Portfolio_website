import { EDUCATION, PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#1D2230] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: About Me */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs tracking-wide text-[#60A5FA]">
              About
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] text-balance">
              Turning ideas into working projects
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#9CA3AF]">
              <p>{PROFILE.intro}</p>
              <p>
                My projects span webcam-based eye tracking for hands-free cursor
                control, hackathon prototypes on the Shardeum blockchain,
                full-featured web interfaces, and ESP32-powered soil-moisture
                irrigation systems presented at a university expo.
              </p>
            </div>
          </div>

          {/* Right: Education */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#1D2230] bg-[#10131A] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#1D2230] pb-4">
                <span className="font-mono text-xs text-[#60A5FA]">Education</span>
                <span className="font-mono text-xs text-[#9CA3AF]">{EDUCATION.year}</span>
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold text-[#F3F4F6] text-balance">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#E5E7EB]">
                {EDUCATION.institution}
              </p>

              <ul className="mt-6 divide-y divide-[#1D2230] border-t border-[#1D2230]">
                {EDUCATION.highlights.map((item) => (
                  <li
                    key={item}
                    className="py-3 text-sm leading-relaxed text-[#9CA3AF]"
                  >
                    {item}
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
