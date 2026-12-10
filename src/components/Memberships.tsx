import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { memberships } from "../data/content";

export function Memberships() {
  return (
    <section id="memberships" className="bg-ivory py-24 sm:py-28 lg:py-32">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="07"
            label="Memberships"
            title={
              <>
                Professional <span className="italic text-gold">Standing.</span>
              </>
            }
            description="Formal affiliations and licences that reflect professional accountability and standing within Kenya's supply chain profession."
          />
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0 lg:mt-16">
          {memberships.map((membership, index) => (
            <Reveal
              key={membership.title}
              delay={index * 90}
              className={`border-t-2 border-t-gold/60 pt-7 ${
                index > 0
                  ? "border-l-0 md:border-l md:border-l-navy/10 md:pl-8"
                  : "md:pr-8"
              } ${index === memberships.length - 1 ? "md:pr-0" : ""}`}
            >
              <p className="eyebrow text-[9px] text-gold">
                {membership.label}
              </p>
              <h3 className="mt-4 max-w-[18rem] font-serif text-[1.35rem] leading-snug text-navy">
                {membership.title}
              </h3>
              <p className="mt-3 max-w-[20rem] text-[12.5px] leading-relaxed text-muted">
                {membership.body}
              </p>
              <div className="mt-7 flex items-baseline justify-between gap-4 border-t border-navy/10 pt-4">
                <span className="text-[9px] uppercase tracking-[0.18em] text-muted">
                  {membership.metaLabel}
                </span>
                <span className="text-[11px] font-medium tracking-[0.08em] text-navy">
                  {membership.metaValue}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
