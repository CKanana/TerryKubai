import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { developmentProgrammes } from "../data/content";

export function ProfessionalDevelopment() {
  return (
    <section
      id="development"
      className="bg-white py-24 sm:py-28 lg:py-36"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  index="07"
                  label="Development"
                  title={
                    <>
                      Professional{" "}
                      <span className="italic text-gold">Development.</span>
                    </>
                  }
                  description="Management, leadership and procurement training undertaken to strengthen professional practice and institutional performance."
                />
                <div className="mt-8 border-l border-gold/50 pl-5">
                  <p className="text-[12.5px] leading-relaxed text-muted">
                    A continued investment in leadership capability, procurement
                    standards and sound public financial management.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="flex items-center justify-between gap-4 pb-3">
              <span className="eyebrow text-[9px] text-muted">
                Selected programmes
              </span>
              <span className="eyebrow text-[9px] text-gold">
                {String(developmentProgrammes.length).padStart(2, "0")}
              </span>
            </div>
            <div className="border-t border-navy/12">
              {developmentProgrammes.map((programme, index) => (
                <Reveal key={programme.title} delay={index * 50}>
                  <article className="group flex gap-5 border-b border-navy/10 py-5 sm:gap-7">
                    <span
                      aria-hidden
                      className="pt-1 font-serif text-xs text-gold/60"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-serif text-[1.15rem] leading-snug text-navy transition-colors duration-300 group-hover:text-forest sm:text-[1.25rem]">
                        {programme.title}
                      </h3>
                      <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
                        {programme.provider}
                        {programme.note ? (
                          <span className="text-gold">
                            {" "}
                            · {programme.note}
                          </span>
                        ) : null}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
