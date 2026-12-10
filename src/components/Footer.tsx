import { ArrowUp, ArrowUpRight } from "lucide-react";
import { navItems, siteConfig } from "../data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/20 bg-navy-deep text-ivory">
      <div className="shell py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center border border-gold/55 font-serif text-base tracking-[0.08em] text-gold">
                TK
              </span>
              <div>
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.26em] text-ivory">
                  Teresia Kubai
                </p>
                <p className="mt-2 text-[8.5px] uppercase tracking-[0.2em] text-white/40">
                  Procurement &amp; Supply Chain Management
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-xs text-[12px] leading-relaxed text-white/45">
              A professional practice grounded in experience, responsible
              resource management and institutional integrity.
            </p>
          </div>

          <nav className="md:col-span-4" aria-label="Footer">
            <p className="eyebrow text-[8px] text-gold/70">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[10px] uppercase tracking-[0.18em] text-white/50 transition-colors duration-300 hover:text-gold-soft"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3 md:text-right">
            <a
              href={siteConfig.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-white/55 transition-colors hover:text-gold-soft"
            >
              Download CV
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} aria-hidden />
            </a>
            <p className="mt-3 text-[11px] text-white/35">
              {siteConfig.location}
            </p>
            <a
              href="#home"
              className="mt-6 inline-flex items-center gap-2 border border-white/12 px-4 py-2.5 text-[9px] uppercase tracking-[0.2em] text-white/50 transition-colors hover:border-gold/60 hover:text-gold-soft"
            >
              Back to top
              <ArrowUp className="h-3 w-3" strokeWidth={1.5} aria-hidden />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[9px] uppercase tracking-[0.16em] text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Teresia Kubai. All rights reserved.</p>
          <p>Experience. Leadership. Integrity.</p>
        </div>
      </div>
    </footer>
  );
}
