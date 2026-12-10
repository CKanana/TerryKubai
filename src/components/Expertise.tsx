import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { expertiseAreas } from "../data/content";

export function Expertise() {
  return (
    <section id="expertise" className="relative bg-ivory py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="03"
            label="Expertise"
            title={
              <>
                Areas of <span className="italic text-gold">Expertise.</span>
              </>
            }
            description="A professional practice spanning the full procurement and supply chain lifecycle — from planning and sourcing to contract oversight, asset stewardship and institutional leadership."
          />
        </Reveal>

        <div className="mt-14 grid gap-px border-y border-navy/10 bg-navy/10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {expertiseAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <Reveal
                key={area.title}
                delay={(index % 3) * 80}
                className="group relative bg-ivory"
              >
                <article className="relative flex h-full flex-col px-7 py-8 transition-colors duration-500 group-hover:bg-white/70 sm:px-8 sm:py-9">
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <Icon
                      className="h-7 w-7 text-gold transition-transform duration-500 group-hover:-translate-y-0.5"
                      strokeWidth={1.35}
                      aria-hidden
                    />
                    <span
                      aria-hidden
                      className="font-serif text-sm text-navy/25"
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-8 font-serif text-[1.45rem] leading-snug text-navy">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                    {area.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-navy/10 pt-5">
                    {area.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[12.5px] leading-relaxed text-navy/65"
                      >
                        <span
                          aria-hidden
                          className="mt-[0.55rem] h-1 w-1 shrink-0 bg-gold"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
