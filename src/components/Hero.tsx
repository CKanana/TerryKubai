import { ArrowDown, Download } from "lucide-react";
import { ImageFrame } from "./ImageFrame";
import { Reveal } from "./Reveal";
import { siteConfig } from "../data/site";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-navy text-ivory"
    >
      <div aria-hidden className="hero-grid absolute inset-0 opacity-70" />
      <div
        aria-hidden
        className="grain pointer-events-none absolute inset-0 opacity-[0.05]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-gold/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-1/3 h-[26rem] w-[26rem] rounded-full bg-forest/25 blur-[130px]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-28 right-0 select-none font-serif text-[24rem] leading-none tracking-[-0.08em] text-white/[0.025] lg:right-4"
      >
        TK
      </span>

      <div className="shell relative flex min-h-[100svh] flex-col justify-center pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          <Reveal className="order-2 lg:order-1 lg:col-span-5">
            <figure className="relative mx-auto max-w-[27rem] lg:max-w-none">
              <div
                aria-hidden
                className="absolute -left-3 -top-3 h-full w-full border border-gold/30"
              />
              <div className="relative overflow-hidden border border-white/10">
                <ImageFrame
                  src={siteConfig.portraitPath}
                  alt="Portrait of Teresia Kubai"
                  label="Portrait of Teresia Kubai"
                  hint="Add her professional photograph at /public/images/teresia-kubai.jpg"
                  className="aspect-[4/5]"
                  priority
                />
              </div>
              <div
                aria-hidden
                className="absolute -bottom-3 -right-3 h-24 w-24 border-b border-r border-gold/60"
              />
              <figcaption className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                <span className="eyebrow text-[9px] text-white/40">Portrait</span>
                <span className="font-serif text-sm italic text-white/65">
                  Teresia Kubai
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-4">
                <span aria-hidden className="h-px w-10 bg-gold/80" />
                <p className="eyebrow text-gold-soft">
                  Procurement &amp; Supply Chain Management
                </p>
              </div>
              <h1 className="mt-7 font-serif text-[clamp(3.2rem,7.5vw,5.7rem)] font-medium leading-[0.96] tracking-[-0.03em] text-ivory">
                Teresia <span className="italic text-gold">Kubai.</span>
              </h1>
              <p className="mt-6 font-serif text-[clamp(1.35rem,2.2vw,1.8rem)] leading-snug text-white/90">
                Experience<span className="text-gold">.</span> Leadership
                <span className="text-gold">.</span> Integrity
                <span className="text-gold">.</span>
              </p>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-7 max-w-xl text-[15px] leading-[1.9] text-white/60 sm:text-base">
                A procurement and supply chain management professional with
                extensive public-sector experience, practical exposure to
                World Bank-funded development programmes, and a background
                spanning procurement governance, contract management and
                institutional operations.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#about"
                  className="group inline-flex items-center justify-between gap-6 bg-gold px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-navy transition-colors duration-300 hover:bg-gold-soft sm:justify-center"
                >
                  Explore My Professional Journey
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                    strokeWidth={1.8}
                  />
                </a>
                <a
                  href={siteConfig.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center justify-center gap-3 border border-white/20 px-6 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:border-gold/70 hover:text-gold-soft"
                >
                  <Download className="h-4 w-4" strokeWidth={1.5} />
                  Download My CV
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-6 text-[9px] uppercase tracking-[0.2em] text-white/45">
                <span>Principal Supply Chain Management Officer</span>
                <span aria-hidden className="hidden h-1 w-1 bg-gold/70 sm:block" />
                <span>County Government of Nyandarua</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
