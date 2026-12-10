import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  descriptionClassName?: string;
};

export function SectionHeading({
  index,
  label,
  title,
  description,
  tone = "light",
  className = "",
  descriptionClassName = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <div className="eyebrow flex items-center gap-3 text-gold">
        <span aria-hidden className="h-px w-8 bg-gold/70" />
        <span>
          {index} <span className="text-gold/40">/</span> {label}
        </span>
      </div>
      <h2
        className={`mt-5 max-w-4xl font-serif text-[clamp(2.15rem,4.2vw,3.5rem)] leading-[1.08] tracking-[-0.015em] ${
          tone === "dark" ? "text-ivory" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 max-w-2xl text-[15px] leading-[1.85] ${
            tone === "dark" ? "text-white/60" : "text-muted"
          } ${descriptionClassName}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
