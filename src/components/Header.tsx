import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { navItems, siteConfig } from "../data/site";

type HeaderProps = {
  activeSection: string;
};

export function Header({ activeSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      menuButton?.focus();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || menuOpen
            ? "border-b border-white/10 bg-navy/95 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-[4.75rem] items-center justify-between gap-6">
          <a
            href="#home"
            className="group flex items-center gap-3"
            aria-label="Teresia Kubai — home"
          >
            <span className="flex h-10 w-10 items-center justify-center border border-gold/60 font-serif text-[15px] tracking-[0.08em] text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-navy">
              TK
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[0.68rem] font-medium uppercase tracking-[0.26em] text-ivory">
                Teresia Kubai
              </span>
              <span className="mt-1.5 hidden text-[8px] uppercase tracking-[0.22em] text-white/40 sm:block">
                Procurement &amp; Supply Chain
              </span>
            </span>
          </a>

          <nav
            className="hidden items-center gap-5 lg:flex xl:gap-7"
            aria-label="Primary"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={
                  activeSection === item.id ? "location" : undefined
                }
                className={`relative py-2 text-[9px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 xl:text-[10px] xl:tracking-[0.22em] ${
                  activeSection === item.id
                    ? "text-gold"
                    : "text-white/60 hover:text-ivory"
                }`}
              >
                {item.label}
                <span
                  aria-hidden
                  className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-500 ${
                    activeSection === item.id ? "w-full" : "w-0"
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 border border-gold/45 px-3 py-2 text-[8px] font-medium uppercase tracking-[0.16em] text-gold-soft transition-colors duration-300 hover:bg-gold hover:text-navy sm:inline-flex lg:px-3.5 xl:px-4 xl:py-2.5 xl:text-[9px] xl:tracking-[0.2em]"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
              Download CV
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-ivory transition-colors hover:border-gold/60 hover:text-gold lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="menu-enter fixed inset-0 z-[60] overflow-y-auto bg-navy text-ivory lg:hidden"
        >
          <div className="flex min-h-full flex-col">
            <div className="shell flex h-[4.75rem] shrink-0 items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-gold/60 font-serif text-[15px] tracking-[0.08em] text-gold">
                  TK
                </span>
                <span className="text-[0.68rem] font-medium uppercase tracking-[0.26em] text-ivory">
                  Teresia Kubai
                </span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMenu}
                className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-ivory transition-colors hover:border-gold/60 hover:text-gold"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="shell flex flex-1 flex-col justify-between pb-10 pt-8">
              <nav aria-label="Mobile primary">
                <ul className="border-y border-white/10">
                  {navItems.map((item, index) => (
                    <li
                      key={item.id}
                      className="border-b border-white/10 last:border-b-0"
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={closeMenu}
                        className="menu-link group flex items-baseline justify-between gap-4 py-4"
                        style={{ animationDelay: `${80 + index * 45}ms` }}
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-serif text-xs text-gold/60">
                            0{index + 1}
                          </span>
                          <span
                            className={`font-serif text-[1.9rem] leading-tight ${
                              activeSection === item.id
                                ? "text-gold"
                                : "text-ivory"
                            }`}
                          >
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-white/25 transition-colors group-hover:text-gold"
                          strokeWidth={1.5}
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-10">
                <a
                  href={siteConfig.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-gold/45 px-5 py-4 text-[10px] font-medium uppercase tracking-[0.22em] text-gold-soft transition-colors hover:bg-gold hover:text-navy"
                >
                  Download Curriculum Vitae
                  <Download className="h-4 w-4" strokeWidth={1.6} />
                </a>
                <p className="mt-6 text-[9px] uppercase tracking-[0.26em] text-white/35">
                  {siteConfig.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
