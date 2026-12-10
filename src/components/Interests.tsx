import {
  Activity,
  Compass,
  HeartHandshake,
  Music2,
  Plane,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { personalInterests } from "../data/content";

const interestIcons: Record<string, LucideIcon> = {
  activity: Activity,
  music: Music2,
  plane: Plane,
  compass: Compass,
  heart: HeartHandshake,
};

export function Interests() {
  return (
    <section
      id="interests"
      className="relative isolate overflow-hidden bg-forest py-24 text-ivory sm:py-28 lg:py-32"
    >
      <div
        aria-hidden
        className="grain pointer-events-none absolute inset-0 opacity-[0.06]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-16 left-1/4 h-[20rem] w-[20rem] rounded-full bg-white/5 blur-[100px]"
      />

      <div className="shell relative grid gap-12 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-4">
          <div className="eyebrow flex items-center gap-3 text-gold-soft/80">
            <span aria-hidden className="h-px w-8 bg-gold-soft/60" />
            <span>
              09 <span className="text-gold-soft/40">/</span> Personal
            </span>
          </div>
          <h2 className="mt-5 font-serif text-[clamp(2.2rem,4.2vw,3.3rem)] leading-[1.08] tracking-[-0.015em]">
            Beyond the <span className="italic text-gold-soft">Profession.</span>
          </h2>
          <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-white/50">
            The interests and commitments that shape life beyond professional
            responsibility.
          </p>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7 lg:col-start-6">
          <span
            aria-hidden
            className="block font-serif text-6xl leading-[0.6] text-gold-soft/40"
          >
            &ldquo;
          </span>
          <blockquote className="mt-5 font-serif text-[clamp(1.3rem,2.1vw,1.75rem)] leading-[1.65] text-ivory/90">
            Beyond my professional responsibilities, I enjoy playing badminton,
            listening to music, travelling and exploring new experiences. I also
            value community service and supporting marginalised members of
            society, particularly older members of the community.
          </blockquote>
          <p className="mt-6 text-[9px] uppercase tracking-[0.26em] text-gold-soft/70">
            Teresia Kubai
          </p>

          <div className="mt-9 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-6">
            {personalInterests.map((interest) => {
              const Icon = interestIcons[interest.icon];
              return (
                <span
                  key={interest.label}
                  className="inline-flex items-center gap-2.5 text-[9px] uppercase tracking-[0.18em] text-white/55"
                >
                  <Icon
                    className="h-3.5 w-3.5 text-gold-soft/70"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  {interest.label}
                </span>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
