import { ArrowUpRight, MapPin, Play } from "lucide-react";

import { BentoCard, Eyebrow } from "@/components/site/bento";
import { Link } from "@tanstack/react-router";
import { ctaHref, profile, tools } from "@/lib/portfolio-data";

export function HeroCard() {
  return (
    <BentoCard className="flex flex-col justify-between gap-10 p-7 md:p-10">
      <div>
        <Eyebrow className="hero-rise">{profile.role}</Eyebrow>
        <h1
          className="hero-rise mt-6 font-display text-[clamp(2.6rem,5.2vw,5rem)] leading-[0.96] tracking-[-0.02em] text-foreground"
          style={{ animationDelay: "120ms" }}
        >
          {profile.headline} <em className="pr-1 italic text-accent">{profile.headlineAccent}</em>
        </h1>
        <p
          className="hero-rise mt-6 max-w-xl text-[15px] leading-[1.75] text-muted-foreground md:text-base"
          style={{ animationDelay: "240ms" }}
        >
          {profile.intro}
        </p>
      </div>

      <div className="hero-rise" style={{ animationDelay: "340ms" }}>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={ctaHref}
            className="group inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-[12px] uppercase tracking-[0.16em] text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5"
          >
            Book a free strategy call
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <Link to="/projects" className="link-underline text-sm text-foreground">
            See my work
          </Link>
        </div>
        <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          Who I work with · {profile.audience}
        </p>
      </div>
    </BentoCard>
  );
}

export function ProfileCard() {
  const initials = profile.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <BentoCard className="flex h-full flex-col p-4 md:p-5">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-secondary">
        {profile.portrait ? (
          <img
            src={profile.portrait}
            alt={`${profile.name}, ${profile.role}`}
            width={900}
            height={1100}
            className="aspect-[4/5] w-full object-cover"
          />
        ) : (
          <div className="flex aspect-[4/5] w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,oklch(0.4_0.14_262/0.8),transparent_70%)]">
            <span className="font-display text-7xl text-foreground/80">{initials}</span>
          </div>
        )}
        {profile.videoUrl && (
          <a
            href={profile.videoUrl}
            target="_blank"
            rel="noreferrer"
            className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-background/80 px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-foreground backdrop-blur transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <Play className="size-3.5" />
            Watch intro
          </a>
        )}
      </div>
      <div className="px-2 pb-2 pt-5">
        <p className="font-display text-3xl leading-none text-foreground">{profile.name}</p>
        <p className="mt-2 text-sm text-muted-foreground">{profile.role}</p>
        <p className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          <MapPin className="size-3.5 text-accent" />
          {profile.location}
        </p>
      </div>
    </BentoCard>
  );
}

export function ToolsCard() {
  return (
    <BentoCard className="py-6">
      <p className="px-7 text-[10px] uppercase tracking-[0.24em] text-muted-foreground md:px-10">
        Tools I work with
      </p>
      <div className="relative mt-5 overflow-hidden">
        <div className="marquee-track flex w-max">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
              {tools.map((tool) => (
                <span
                  key={`${half}-${tool}`}
                  className="flex items-center gap-7 px-7 font-display text-2xl whitespace-nowrap text-foreground/90"
                >
                  {tool}
                  <span className="text-sm text-accent">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </BentoCard>
  );
}
