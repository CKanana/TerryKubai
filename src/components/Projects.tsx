import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { developmentProjects } from "../data/content";

export function Projects() {
  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden bg-navy py-24 text-ivory sm:py-28 lg:py-36"
    >
      <div
        aria-hidden
        className="grain pointer-events-none absolute inset-0 opacity-[0.05]"
      />
      <div
        aria-hidden
        className="hero-grid absolute inset-0 opacity-35"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[32rem] w-[32rem] rounded-full bg-gold/10 blur-[130px]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-0 select-none font-serif text-[20rem] leading-none tracking-[-0.08em] text-white/[0.02]"
      >
        WB
      </span>

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            index="05"
            label="Projects"
            tone="dark"
            title={
              <>
                Selected Projects &{" "}
                <span className="italic text-gold">
                  Development Programme Experience.
                </span>
              </>
            }
            description="Practical procurement experience within World Bank-funded programmes, contributing to project implementation under international procurement and accountability requirements."
          />
        </Reveal>

        <div className="mt-14 border-t border-white/10 lg:mt-16">
          {developmentProjects.map((project, index) => {
            const Icon = project.icon;

            return (
              <Reveal key={project.id}>
                <article className="grid gap-9 border-b border-white/10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
                  <div className="lg:col-span-3">
                    <div className="flex items-start justify-between gap-4">
                      <span
                        aria-hidden
                        className="font-serif text-4xl leading-none text-gold/30"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Icon
                        className="h-7 w-7 text-gold/70"
                        strokeWidth={1.3}
                        aria-hidden
                      />
                    </div>

                    <dl className="mt-7 space-y-5">
                      <div>
                        <dt className="eyebrow text-[8px] text-white/35">
                          Organisation
                        </dt>
                        <dd className="mt-1.5 text-[12.5px] leading-relaxed text-ivory/75">
                          {project.organisation}
                        </dd>
                      </div>
                      <div>
                        <dt className="eyebrow text-[8px] text-white/35">
                          Funding
                        </dt>
                        <dd className="mt-1.5 text-[12.5px] text-gold-soft">
                          {project.funding}
                        </dd>
                      </div>
                      {project.status ? (
                        <div>
                          <dt className="eyebrow text-[8px] text-white/35">
                            Status
                          </dt>
                          <dd className="mt-1.5 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-gold-soft">
                            <span
                              aria-hidden
                              className="h-1.5 w-1.5 bg-gold"
                            />
                            {project.status}
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                  </div>

                  <div className="lg:col-span-8 lg:col-start-5">
                    <p className="eyebrow text-[8px] text-gold/80">
                      {project.shortName} · World Bank-funded
                    </p>
                    <h3 className="mt-3 max-w-3xl font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-tight text-ivory">
                      {project.name}
                    </h3>
                    <p className="mt-4 max-w-2xl text-[13.5px] leading-relaxed text-white/55">
                      {project.summary}
                    </p>

                    <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {project.contributions.map((contribution) => (
                        <li
                          key={contribution}
                          className="flex gap-3 text-[12.5px] leading-relaxed text-white/65"
                        >
                          <span
                            aria-hidden
                            className="mt-[0.6rem] h-px w-4 shrink-0 bg-gold/60"
                          />
                          <span>{contribution}</span>
                        </li>
                      ))}
                    </ul>

                    {project.value ? (
                      <div className="mt-8 border-l-2 border-gold pl-5">
                        <p className="eyebrow text-[8px] text-gold">
                          Approx. project value
                        </p>
                        <p className="mt-2 font-serif text-2xl text-ivory">
                          {project.value}
                        </p>
                        <p className="mt-1.5 max-w-sm text-[10px] leading-relaxed text-white/40">
                          {project.valueNote}
                        </p>
                      </div>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <p className="mt-8 max-w-3xl text-[10.5px] leading-relaxed text-white/35">
            These references describe institutional programmes delivered by the
            County Government of Nyandarua. Her contribution formed part of the
            wider implementing team, and stated project values refer to overall
            programme funding — not funds personally managed.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
