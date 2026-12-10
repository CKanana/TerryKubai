import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const highlights = [
  {
    value: "MSc",
    label: "Procurement and Contract Management",
  },
  {
    value: "KISM",
    label: "Professional membership",
  },
  {
    value: "20+ Years",
    label: "Professional career history",
  },
];

export function Introduction() {
  return (
    <section id="profile" className="bg-ivory py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="01"
            label="Profile"
            title={
              <>
                A Career Built on Experience,{" "}
                <span className="italic text-gold">Responsibility</span> and
                Leadership.
              </>
            }
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="font-serif text-[clamp(1.35rem,2vw,1.7rem)] leading-[1.55] text-navy">
              Teresia Kubai is an experienced procurement and supply chain
              management professional whose career spans public-sector
              administration, procurement operations, supplier management and
              institutional leadership, with practical exposure to World
              Bank-funded development programmes.
            </p>
          </Reveal>

          <div className="space-y-5 lg:col-span-6 lg:col-start-7">
            <Reveal delay={100}>
              <p className="text-[15px] leading-[1.9] text-muted">
                She currently serves as Principal Supply Chain Management
                Officer at the County Government of Nyandarua, where her work
                centres on procurement planning, regulatory compliance,
                contract management, supplier relationships, inventory
                management and institutional coordination. She also contributes
                to the implementation of World Bank-funded programmes in the
                county, including KCSAP and the ongoing NAVCDP.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p className="text-[15px] leading-[1.9] text-muted">
                Her earlier professional experience in school administration,
                purchasing and executive office operations has provided her
                with a broad understanding of organisational management. She
                brings practical familiarity with World Bank procurement
                guidelines and the STEP system, and an understanding of the
                procurement requirements applicable to World Bank and UN-funded
                programmes.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid border-y border-navy/10 sm:grid-cols-3">
          {highlights.map((highlight, index) => (
            <Reveal
              key={highlight.value}
              delay={index * 90}
              className={`py-7 sm:px-8 sm:first:pl-0 sm:last:pr-0 ${
                index > 0
                  ? "border-t border-navy/10 sm:border-l sm:border-t-0"
                  : ""
              }`}
            >
              <div className="flex items-start gap-4">
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold"
                />
                <div>
                  <p className="font-serif text-2xl leading-tight tracking-[-0.01em] text-navy">
                    {highlight.value}
                  </p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-muted">
                    {highlight.label}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
