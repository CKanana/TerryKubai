import { Reveal } from "./Reveal";
import { systems } from "../data/content";

export function Systems() {
  return (
    <section id="systems" className="bg-white py-20 sm:py-24">
      <div className="shell">
        <Reveal>
          <div className="relative border border-navy/10 bg-ivory/65 px-6 py-10 sm:px-10 lg:px-12 lg:py-12">
            <span
              aria-hidden
              className="absolute left-0 top-0 h-10 w-px bg-gold/60"
            />
            <span
              aria-hidden
              className="absolute left-0 top-0 h-px w-10 bg-gold/60"
            />

            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <div className="eyebrow flex items-center gap-3 text-gold">
                  <span aria-hidden className="h-px w-8 bg-gold/70" />
                  <span>
                    08 <span className="text-gold/40">/</span> Systems
                  </span>
                </div>
                <h2 className="mt-5 font-serif text-[clamp(1.8rem,3vw,2.35rem)] leading-tight tracking-[-0.01em] text-navy">
                  Systems &amp; Technical Proficiency.
                </h2>
                <p className="mt-4 max-w-sm text-[12.5px] leading-relaxed text-muted">
                  Platforms applied across procurement, financial management,
                  records and institutional administration.
                </p>
              </div>

              <div className="lg:col-span-7 lg:col-start-6">
                <div className="grid sm:grid-cols-2 sm:gap-x-8">
                  {systems.map((system, index) => (
                    <div
                      key={system}
                      className="flex items-start gap-3 border-t border-navy/10 py-3.5"
                    >
                      <span
                        aria-hidden
                        className="pt-0.5 font-serif text-[10px] text-gold/70"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[12.5px] leading-relaxed text-navy/75">
                        {system}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
