import { Reveal } from "./Reveal";
import {
  featuredSystem,
  procurementCapabilities,
  systems,
} from "../data/content";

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

            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <div className="eyebrow flex items-center gap-3 text-gold">
                  <span aria-hidden className="h-px w-8 bg-gold/70" />
                  <span>
                    09 <span className="text-gold/40">/</span> Systems
                  </span>
                </div>
                <h2 className="mt-5 font-serif text-[clamp(1.8rem,3vw,2.35rem)] leading-tight tracking-[-0.01em] text-navy">
                  Systems &amp; Technical Proficiency.
                </h2>
                <p className="mt-4 max-w-sm text-[12.5px] leading-relaxed text-muted">
                  Platforms and procurement frameworks applied across
                  institutional operations and internationally funded
                  programmes.
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-navy/10 pt-5">
                  {procurementCapabilities.map((capability) => (
                    <li
                      key={capability}
                      className="flex gap-3 text-[11.5px] leading-relaxed text-navy/65"
                    >
                      <span
                        aria-hidden
                        className="mt-[0.45rem] h-1 w-1 shrink-0 bg-gold"
                      />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7 lg:col-start-6">
                <div className="relative border border-navy/10 bg-white/70 p-6 sm:p-7">
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 h-16 w-px bg-gold/70"
                  />
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 h-px w-16 bg-gold/70"
                  />

                  <div>
                    <p className="eyebrow text-[8px] text-gold">
                      World Bank procurement system
                    </p>
                    <p className="mt-4 font-serif text-4xl leading-none text-navy">
                      {featuredSystem.acronym}
                    </p>
                    <p className="mt-2 max-w-md font-serif text-lg leading-snug text-navy/75">
                      {featuredSystem.name}
                    </p>
                  </div>

                  <p className="mt-5 max-w-xl text-[12.5px] leading-[1.8] text-muted">
                    {featuredSystem.description}
                  </p>
                </div>

                <div className="mt-8">
                  <div className="flex items-center justify-between gap-4">
                    <p className="eyebrow text-[8px] text-muted">
                      Additional systems
                    </p>
                    <p className="eyebrow text-[8px] text-gold">
                      {String(systems.length).padStart(2, "0")}
                    </p>
                  </div>
                  <div className="mt-3 grid sm:grid-cols-2 sm:gap-x-8">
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
