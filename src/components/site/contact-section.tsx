import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { profile, socials } from "@/lib/portfolio-data";

export function ContactSection() {
  return (
    <footer id="contact" className="bg-foreground text-background">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-background/60">
            <span className="h-px w-8 bg-accent" />
            Contact
          </div>

          <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.95] tracking-[-0.02em]">
            Have something <em className="pr-1 italic text-accent">complicated</em> to make calm?
          </h2>

          <a
            href={`mailto:${profile.email}`}
            className="group mt-10 inline-flex items-center gap-4 border-b border-background/30 pb-2 text-lg transition-colors hover:border-accent md:text-2xl"
          >
            {profile.email}
            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:size-6" />
          </a>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-background/60">
            {profile.availability}. I reply to everything within two working days — usually with
            questions.
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col gap-8 border-t border-background/15 pt-8 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[11px] uppercase tracking-[0.18em]">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  className="text-background/70 transition-colors hover:text-accent"
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.2em] text-background/45">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span>{profile.location}</span>
            <a href="#top" className="transition-colors hover:text-accent">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
