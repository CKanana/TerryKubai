import { useState, type FormEvent } from "react";
import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { siteConfig } from "../data/site";

export function Contact() {
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "Professional enquiry");
    const message = String(data.get("message") ?? "");

    const mailSubject = encodeURIComponent(
      `Professional enquiry — ${subject || name}`,
    );
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );

    window.location.href = `mailto:${siteConfig.email}?subject=${mailSubject}&body=${mailBody}`;
    setPrepared(true);
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-navy py-24 text-ivory sm:py-28 lg:py-36"
    >
      <div
        aria-hidden
        className="grain pointer-events-none absolute inset-0 opacity-[0.05]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-gold/10 blur-[130px]"
      />
      <div
        aria-hidden
        className="hero-grid absolute inset-0 opacity-40"
      />

      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                index="10"
                label="Contact"
                tone="dark"
                title={
                  <>
                    Let&rsquo;s Begin a{" "}
                    <span className="italic text-gold">Conversation.</span>
                  </>
                }
                description="For professional enquiries, collaboration or opportunities to contribute, I welcome a considered conversation."
              />
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-10 space-y-0">
                <div className="flex items-start gap-4 border-t border-white/10 py-5">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <div>
                    <p className="eyebrow text-[8px] text-white/40">Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mt-1.5 inline-block text-[13px] text-ivory/80 transition-colors hover:text-gold-soft"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-white/10 py-5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <div>
                    <p className="eyebrow text-[8px] text-white/40">
                      Location
                    </p>
                    <p className="mt-1.5 text-[13px] text-ivory/80">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-y border-white/10 py-5">
                  <Download
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <div>
                    <p className="eyebrow text-[8px] text-white/40">
                      Curriculum vitae
                    </p>
                    <a
                      href={siteConfig.cvUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1.5 inline-flex items-center gap-2 text-[13px] text-ivory/80 transition-colors hover:text-gold-soft"
                    >
                      Download the full CV
                      <ArrowUpRight
                        className="h-3 w-3"
                        strokeWidth={1.5}
                        aria-hidden
                      />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160} className="lg:col-span-6 lg:col-start-7">
            <form
              onSubmit={handleSubmit}
              className="border border-white/10 bg-white/[0.025] p-6 sm:p-8"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="eyebrow text-[8px] text-white/45">
                    Full name
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="contact-input mt-2 w-full border-0 border-b border-white/15 bg-transparent px-0 py-2.5 text-[13px] text-ivory placeholder:text-white/25 focus:border-gold focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="eyebrow text-[8px] text-white/45">
                    Email address
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="contact-input mt-2 w-full border-0 border-b border-white/15 bg-transparent px-0 py-2.5 text-[13px] text-ivory placeholder:text-white/25 focus:border-gold focus:outline-none"
                  />
                </label>
              </div>

              <label className="mt-6 block">
                <span className="eyebrow text-[8px] text-white/45">
                  Subject
                </span>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="What would you like to discuss?"
                  className="contact-input mt-2 w-full border-0 border-b border-white/15 bg-transparent px-0 py-2.5 text-[13px] text-ivory placeholder:text-white/25 focus:border-gold focus:outline-none"
                />
              </label>

              <label className="mt-6 block">
                <span className="eyebrow text-[8px] text-white/45">
                  Message
                </span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Your message"
                  className="contact-input mt-2 w-full resize-none border-0 border-b border-white/15 bg-transparent px-0 py-2.5 text-[13px] text-ivory placeholder:text-white/25 focus:border-gold focus:outline-none"
                />
              </label>

              <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[18rem] text-[10px] leading-relaxed text-white/35">
                  This form prepares an email in your mail application. No data
                  is stored on this website.
                </p>
                <button
                  type="submit"
                  className="group inline-flex shrink-0 items-center justify-center gap-3 bg-gold px-6 py-3.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-navy transition-colors duration-300 hover:bg-gold-soft"
                >
                  Send Enquiry
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                    aria-hidden
                  />
                </button>
              </div>

              {prepared ? (
                <p
                  role="status"
                  className="mt-5 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-gold-soft"
                >
                  Your email application has been opened with the message
                  prepared. If it did not open, please email directly using the
                  address provided.
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
