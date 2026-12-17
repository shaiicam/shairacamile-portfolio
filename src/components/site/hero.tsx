import { ArrowDown, ArrowUpRight } from "lucide-react";

import { disciplines, profile } from "@/lib/portfolio-data";

function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-foreground/15 bg-foreground py-3.5 text-background">
      <div className="marquee-track flex w-max">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
            {disciplines.map((item) => (
              <span
                key={`${half}-${item}`}
                className="flex items-center gap-7 px-7 text-[11px] uppercase tracking-[0.28em] whitespace-nowrap"
              >
                {item}
                <span className="text-accent">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Editorial meta row */}
        <div className="flex items-center justify-between border-b border-border pt-24 pb-4 text-[10px] uppercase tracking-[0.24em] text-muted-foreground md:pt-28">
          <span>Selected work · 2023—2026</span>
          <span className="hidden sm:inline">{profile.location} · 38.7°N</span>
          <span className="hidden md:inline">Portfolio № 04</span>
        </div>

        <div className="grid gap-12 pt-10 pb-14 lg:grid-cols-12 lg:gap-12 lg:pt-14 lg:pb-20">
          {/* Statement */}
          <div className="flex flex-col justify-between gap-12 lg:col-span-7">
            <div className="hidden max-w-xs lg:block">
              <p className="font-display text-[1.35rem] leading-[1.35] italic text-muted-foreground">
                “Reduce until it breaks, then add one thing back.”
              </p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-muted-foreground/70">
                Studio note · 2026
              </p>
            </div>

            <div>
              <div
                className="hero-rise flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-accent"
                style={{ animationDelay: "60ms" }}
              >
                <span className="h-px w-10 bg-accent" />
                {profile.role}
              </div>

              <h1
                className="hero-rise mt-6 font-display text-[clamp(2.9rem,5.6vw,5.6rem)] leading-[0.93] tracking-[-0.02em] text-foreground"
                style={{ animationDelay: "160ms" }}
              >
                Calm interfaces for <em className="pr-1 italic text-accent">complicated</em>{" "}
                products.
              </h1>

              <p
                className="hero-rise mt-7 max-w-xl text-[15px] leading-[1.75] text-muted-foreground md:text-base"
                style={{ animationDelay: "280ms" }}
              >
                {profile.intro}
              </p>

              <div
                className="hero-rise mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
                style={{ animationDelay: "400ms" }}
              >
                <a
                  href="#work"
                  className="group inline-flex items-center gap-3 rounded-sm bg-foreground px-6 py-3.5 text-[12px] uppercase tracking-[0.18em] text-background transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  Selected work
                  <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="link-underline text-sm text-foreground"
                >
                  {profile.email}
                </a>
                <span className="hidden text-[11px] uppercase tracking-[0.18em] text-muted-foreground sm:inline">
                  {profile.availability}
                </span>
              </div>
            </div>
          </div>

          {/* Portrait */}
          <div className="hero-rise lg:col-span-5" style={{ animationDelay: "340ms" }}>
            <figure className="relative">
              <div className="relative overflow-hidden border border-border bg-secondary">
                <img
                  src={profile.portrait}
                  alt={`${profile.name}, ${profile.role.toLowerCase()}`}
                  width={900}
                  height={1200}
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-foreground/10" />
                <a
                  href="#contact"
                  className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-sm bg-accent px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Say hello
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
              <figcaption className="mt-3 flex items-start justify-between gap-4 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <span>Fig. 01 — Studio, Lisbon</span>
                <span className="text-right">Photo · 2026</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}
