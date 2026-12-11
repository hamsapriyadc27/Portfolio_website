import { SKILL_GROUPS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[#1A1F2C] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-wide text-[#60A5FA]">
            Technical Skills
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F3F4F6] text-balance">
            Languages, frameworks, and tools
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-[#1E2534] bg-[#0D1017] p-6 transition-colors duration-200 hover:border-[#2F3B54]"
            >
              <div className="flex items-baseline justify-between gap-3 border-b border-[#1A1F2C] pb-3.5">
                <h3 className="font-display text-base font-semibold text-[#F3F4F6]">
                  {group.category}
                </h3>
                <span className="font-mono text-xs tabular-nums text-[#60A5FA]">
                  {group.index}
                </span>
              </div>

              <p className="mt-4 text-sm leading-7 text-[#D1D5DB]">
                {group.items.map((item, idx) => (
                  <span key={item}>
                    <span>{item}</span>
                    {idx < group.items.length - 1 && (
                      <span aria-hidden="true" className="mx-2 text-[#4B5563]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
