import { SKILL_GROUPS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[#1D2230] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-wide text-[#60A5FA]">
            Technical Skills
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F4F6] text-balance">
            Languages, frameworks, and tools
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-[#1D2230] bg-[#10131A] p-6"
            >
              <h3 className="font-display text-base font-semibold text-[#F3F4F6] border-b border-[#1D2230] pb-3">
                {group.category}
              </h3>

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
