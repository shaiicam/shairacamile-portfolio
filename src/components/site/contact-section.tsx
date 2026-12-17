import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { ctaHref, profile, socials } from "@/lib/portfolio-data";

export function ContactSection() {
  return (
    <footer id="contact" className="mt-24 border-t border-border bg-background/60">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
        <Reveal>
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-accent">
            <span className="h-px w-8 bg-accent" />
            Contact
          </div>

          <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.95] tracking-[-0.02em]">
            Ready to stop leaving <em className="pr-1 italic text-accent">money</em> on the table?
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            No more manual follow-up. Book a free strategy call and we'll map out what to
            automate first.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={ctaHref}
              className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-[12px] uppercase tracking-[0.16em] text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              Book a free strategy call
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href={`mailto:${profile.email}`} className="link-underline text-base text-foreground">
              {profile.email}
            </a>
          </div>
        </Reveal>

        {profile.bookingUrl && (
          <div className="mt-14 overflow-hidden rounded-2xl border border-border bg-background">
            <iframe
              src={profile.bookingUrl}
              title="Book a call with Camile"
              loading="lazy"
              className="h-[720px] w-full"
            />
          </div>
        )}

        <div className="mt-16 flex flex-col gap-8 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[11px] uppercase tracking-[0.18em]">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  className="text-muted-foreground transition-colors hover:text-accent"
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span>{profile.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
