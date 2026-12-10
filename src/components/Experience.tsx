import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { experienceEntries } from "../data/content";

export function Experience() {
  const [expanded, setExpanded] = useState<string[]>([
    experienceEntries[0].id,
  ]);

  const toggle = (id: string) => {
    setExpanded((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <section id="experience" className="bg-white py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-16">
          <Reveal>
            <SectionHeading
              index="04"
              label="Experience"
              title={
                <>
                  A Journey of{" "}
                  <span className="italic text-gold">Professional Growth.</span>
                </>
              }
            />
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 max-w-xs border-l border-navy/10 pl-5 text-[12.5px] leading-relaxed text-muted lg:mb-1 lg:mt-0">
              A progressive record of administrative, purchasing and supply
              chain responsibility across public and private organisations.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-14 max-w-5xl lg:mt-16">
          <div
            aria-hidden
            className="absolute bottom-2 left-[5px] top-2 w-px bg-navy/15"
          />

          {experienceEntries.map((entry, index) => {
            const isOpen = expanded.includes(entry.id);
            const isCurrent = Boolean(entry.current);

            return (
              <Reveal
                key={entry.id}
                className="relative pb-7 pl-9 last:pb-0 sm:pl-14"
              >
                <span
                  aria-hidden
                  className={`absolute left-0 top-2 z-10 h-[11px] w-[11px] rotate-45 ring-4 ring-white ${
                    isCurrent
                      ? "bg-gold"
                      : "border border-navy/35 bg-white"
                  }`}
                />

                <article
                  className={`border transition-colors duration-500 ${
                    isCurrent
                      ? "border-navy bg-navy text-ivory shadow-[0_30px_90px_-50px_rgba(20,36,58,0.7)]"
                      : "border-navy/10 bg-[#fbfaf7] hover:border-gold/40"
                  }`}
                >
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="pr-2">
                        <p
                          className={`eyebrow text-[9px] ${
                            isCurrent ? "text-gold-soft" : "text-gold"
                          }`}
                        >
                          {entry.period}
                        </p>
                        <h3
                          className={`mt-3 font-serif text-[1.45rem] leading-tight sm:text-[1.7rem] ${
                            isCurrent ? "text-ivory" : "text-navy"
                          }`}
                        >
                          {entry.role}
                        </h3>
                        <p
                          className={`mt-2 text-[13px] ${
                            isCurrent ? "text-white/55" : "text-muted"
                          }`}
                        >
                          {entry.organisation}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        {isCurrent ? (
                          <span className="border border-gold/40 px-3 py-1 text-[8px] font-medium uppercase tracking-[0.2em] text-gold-soft">
                            Current
                          </span>
                        ) : (
                          <span
                            aria-hidden
                            className="font-serif text-xs text-navy/25"
                          >
                            0{index + 1}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggle(entry.id)}
                      aria-expanded={isOpen}
                      aria-controls={`responsibilities-${entry.id}`}
                      className={`mt-6 flex w-full items-center justify-between gap-4 border-t pt-5 text-[9px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                        isCurrent
                          ? "border-white/15 text-gold-soft/80 hover:text-gold-soft"
                          : "border-navy/10 text-navy/55 hover:text-gold"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className="h-px w-5 bg-current opacity-50"
                        />
                        Responsibilities
                      </span>
                      <span className="flex items-center gap-2">
                        {isOpen ? "Collapse" : "Expand"}
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-500 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          strokeWidth={1.6}
                          aria-hidden
                        />
                      </span>
                    </button>

                    <div
                      id={`responsibilities-${entry.id}`}
                      className={`grid transition-all duration-500 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ul className="grid gap-x-8 gap-y-2.5 pt-5 sm:grid-cols-2">
                          {entry.responsibilities.map((responsibility) => (
                            <li
                              key={responsibility}
                              className={`flex gap-3 text-[12.5px] leading-relaxed ${
                                isCurrent ? "text-white/65" : "text-muted"
                              }`}
                            >
                              <span
                                aria-hidden
                                className="mt-[0.55rem] h-1 w-1 shrink-0 bg-gold"
                              />
                              <span>{responsibility}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
