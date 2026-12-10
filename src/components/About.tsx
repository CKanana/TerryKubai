import { ImageFrame } from "./ImageFrame";
import { Reveal } from "./Reveal";
import { siteConfig } from "../data/site";

export function About() {
  return (
    <section id="about" className="bg-white py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -right-3 -top-3 h-full w-full border border-gold/25"
                />
                <div className="relative overflow-hidden border border-navy/10">
                  <ImageFrame
                    src={siteConfig.aboutImagePath}
                    fallbackSrc={siteConfig.portraitPath}
                    alt="Teresia Kubai speaking at a professional event"
                    label="Professional engagement"
                    hint="Add a second professional photograph at /public/images/teresia-kubai-about.jpg"
                    className="aspect-[4/5]"
                  />
                </div>
                <div
                  aria-hidden
                  className="absolute -bottom-3 -left-3 h-20 w-20 border-b border-l border-gold/50"
                />
              </div>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-navy/10 pt-4">
                <span className="eyebrow text-[9px] text-muted">
                  In session
                </span>
                <span className="font-serif text-sm italic text-navy/60">
                  Professional forum
                </span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <div className="eyebrow flex items-center gap-3 text-gold">
                <span aria-hidden className="h-px w-8 bg-gold/70" />
                <span>
                  02 <span className="text-gold/40">/</span> About
                </span>
              </div>
              <h2 className="mt-5 font-serif text-[clamp(2.15rem,4.2vw,3.35rem)] leading-[1.1] tracking-[-0.015em] text-navy">
                Beyond Procurement. A{" "}
                <span className="italic text-gold">
                  Commitment to Professional Excellence.
                </span>
              </h2>
            </Reveal>

            <div className="mt-8 space-y-6 text-[15px] leading-[1.9] text-muted">
              <Reveal delay={80}>
                <p>
                  Teresia Kubai's professional journey has been shaped by a
                  steady progression through administrative, purchasing and
                  leadership roles. Beginning in executive office operations
                  and school administration, she developed an early
                  appreciation for organisation, process and service —
                  foundations she would later bring to procurement.
                </p>
              </Reveal>
              <Reveal delay={140}>
                <p>
                  Her career in supply chain management began with hands-on
                  purchasing work and progressed through senior leadership
                  positions — including Chief and Principal Supply Chain
                  Management Officer — within the County Government of
                  Nyandarua. Today she leads procurement planning, contract
                  management, supplier engagement and compliance functions that
                  support the effective use of public resources.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p>
                  She also contributes to the implementation of World
                  Bank-funded development programmes in the county, including
                  the Kenya Climate Smart Agriculture Project (KCSAP) and the
                  ongoing National Agricultural Value Chain Development Project
                  (NAVCDP). This work has given her practical experience within
                  project procurement arrangements governed by World Bank
                  guidelines, with proficiency in the STEP procurement system.
                  Her understanding also extends to the procurement
                  requirements and procedures applicable to World Bank and
                  UN-funded programmes.
                </p>
              </Reveal>
              <Reveal delay={260}>
                <p>
                  She is committed to responsible resource management,
                  transparency and clear accountability. Her approach combines
                  technical discipline with a deep respect for the institutions
                  and communities that procurement serves — and a belief that
                  good systems are built by people who take standards
                  seriously.
                </p>
              </Reveal>
            </div>

            <Reveal delay={320}>
              <figure className="mt-10 border-l-2 border-gold pl-6">
                <blockquote className="font-serif text-xl leading-relaxed text-navy sm:text-2xl">
                  Good procurement is measured not only by what is bought, but
                  by the trust it preserves.
                </blockquote>
                <figcaption className="mt-4 text-[9px] uppercase tracking-[0.26em] text-muted">
                  A guiding principle
                </figcaption>
              </figure>

              <div className="mt-10 flex items-center gap-5 border-t border-navy/10 pt-7">
                <span
                  aria-hidden
                  className="flex h-11 w-11 items-center justify-center border border-gold/50 font-serif text-xs tracking-[0.08em] text-gold"
                >
                  TK
                </span>
                <div>
                  <p className="font-serif text-xl italic text-navy">
                    Teresia Kubai
                  </p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-muted">
                    Procurement &amp; Supply Chain Management
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
