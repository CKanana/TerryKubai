import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import {
  additionalCredentials,
  featuredCredentials,
} from "../data/content";

export function Education() {
  const [showEarlier, setShowEarlier] = useState(false);

  return (
    <section id="education" className="bg-ivory py-24 sm:py-28 lg:py-36">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="06"
            label="Education"
            title={
              <>
                Education &amp;{" "}
                <span className="italic text-gold">Qualifications.</span>
              </>
            }
            description="Formal qualifications in procurement, contract management, business administration and information systems — each supporting a practical, standards-led approach."
          />
        </Reveal>

        <div className="mt-14 border-t border-navy/12 lg:mt-16">
          {featuredCredentials.map((credential, index) => (
            <Reveal key={credential.title}>
              <article className="group grid gap-5 border-b border-navy/12 py-8 transition-colors duration-500 hover:bg-white/45 lg:grid-cols-12 lg:items-start lg:gap-8 lg:py-10">
                <div className="flex items-center gap-4 lg:col-span-3">
                  <span
                    aria-hidden
                    className="font-serif text-3xl leading-none text-gold/30"
                  >
                    0{index + 1}
                  </span>
                  <span className="eyebrow text-[9px] text-gold">
                    {credential.tier}
                  </span>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="max-w-xl font-serif text-[1.55rem] leading-snug text-navy sm:text-[1.8rem]">
                    {credential.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
                    {credential.institution}
                  </p>
                </div>

                <div className="lg:col-span-3 lg:text-right">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-navy/65">
                    {credential.period}
                  </p>
                  <p className="mt-2 text-[12px] italic text-gold">
                    {credential.detail}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <button
            type="button"
            onClick={() => setShowEarlier((value) => !value)}
            aria-expanded={showEarlier}
            aria-controls="earlier-qualifications"
            className="flex w-full items-center justify-between gap-6 border-y border-navy/12 py-5 text-left transition-colors duration-300 hover:border-gold/50"
          >
            <div>
              <span className="eyebrow text-[9px] text-gold">
                Earlier qualifications
              </span>
              <p className="mt-2 font-serif text-lg text-navy">
                Additional academic and professional records
              </p>
            </div>
            <span className="flex shrink-0 items-center gap-3 text-[9px] font-medium uppercase tracking-[0.2em] text-navy/55">
              {showEarlier ? "Hide" : "View"} 5 records
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-500 ${
                  showEarlier ? "rotate-180" : ""
                }`}
                strokeWidth={1.5}
                aria-hidden
              />
            </span>
          </button>

          <div
            id="earlier-qualifications"
            className={`grid transition-all duration-500 ease-in-out ${
              showEarlier
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="grid gap-x-12 pb-2 sm:grid-cols-2">
                {additionalCredentials.map((credential) => (
                  <div
                    key={credential.title}
                    className="border-b border-navy/10 py-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif text-[1.05rem] leading-snug text-navy">
                        {credential.title}
                      </h3>
                      <span className="shrink-0 text-[9px] uppercase tracking-[0.15em] text-muted">
                        {credential.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">
                      {credential.institution}
                      {credential.detail ? (
                        <span className="text-gold"> · {credential.detail}</span>
                      ) : null}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
