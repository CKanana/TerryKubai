import { useState } from "react";

type ImageFrameProps = {
  src: string;
  fallbackSrc?: string;
  alt: string;
  label: string;
  hint: string;
  className?: string;
  priority?: boolean;
};

export function ImageFrame({
  src,
  fallbackSrc,
  alt,
  label,
  hint,
  className = "",
  priority = false,
}: ImageFrameProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading",
  );

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setStatus("loading");
      setCurrentSrc(fallbackSrc);
      return;
    }
    setStatus("error");
  };

  return (
    <div
      className={`relative isolate overflow-hidden bg-[#e9e2d5] ${className}`}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,255,255,0.65),transparent_60%)]"
        />
        <div
          aria-hidden
          className="absolute inset-4 border border-navy/10 sm:inset-5"
        />
        <span
          aria-hidden
          className="absolute left-5 top-5 h-6 w-px bg-gold/60 sm:left-7 sm:top-7"
        />
        <span
          aria-hidden
          className="absolute left-5 top-5 h-px w-6 bg-gold/60 sm:left-7 sm:top-7"
        />
        <span
          aria-hidden
          className="absolute bottom-5 right-5 h-6 w-px bg-gold/40 sm:bottom-7 sm:right-7"
        />
        <span
          aria-hidden
          className="absolute bottom-5 right-5 h-px w-6 bg-gold/40 sm:bottom-7 sm:right-7"
        />
        <span className="relative font-serif text-[clamp(4.5rem,12vw,8rem)] font-medium leading-none tracking-[-0.05em] text-navy/80">
          TK
        </span>
        <span className="relative mt-5 h-px w-14 bg-gold/80" />
        <span className="relative mt-5 px-6 text-[9px] font-medium uppercase tracking-[0.3em] text-navy/55">
          {label}
        </span>
        <span className="relative mt-3 max-w-[17rem] px-6 text-[11px] leading-relaxed text-navy/40">
          {hint}
        </span>
      </div>

      {status !== "error" ? (
        <img
          key={currentSrc}
          src={currentSrc}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={handleError}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : null}
    </div>
  );
}
