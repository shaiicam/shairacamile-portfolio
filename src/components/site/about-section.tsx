import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { BentoCard, Eyebrow, serviceIcons } from "@/components/site/bento";
import { services } from "@/lib/portfolio-data";

export function ServicesCard() {
  return (
    <BentoCard className="h-full p-7 md:p-10">
      <Eyebrow>What I build</Eyebrow>
      <h2 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-none tracking-[-0.02em] text-foreground">
        Systems that <em className="italic text-accent">run themselves</em>
      </h2>
      <ul className="mt-7 divide-y divide-border">
        {services.map((service) => {
          const Icon = serviceIcons[service.icon];
          return (
            <li key={service.title} className="flex items-start gap-4 py-3.5">
              <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-accent">
                <Icon className="size-4" />
              </span>
              <div>
                <p className="text-[15px] text-foreground">{service.title}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <Link
        to="/services"
        className="group mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-foreground"
      >
        See all services
        <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </BentoCard>
  );
}

export function AboutCard() {
  return (
    <BentoCard className="h-full p-7 md:p-10">
      <Eyebrow>About</Eyebrow>
      <h2 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.02] tracking-[-0.02em] text-foreground">
        Messy manual work, <em className="italic text-accent">made simple</em>
      </h2>
      <div className="mt-6 space-y-4 text-[14.5px] leading-[1.75] text-muted-foreground">
        <p>
          I'm an AI automation specialist based in the Philippines. I started in GoHighLevel,
          building funnels, CRM pipelines and follow-up workflows, and now build AI-powered
          systems with n8n, Make and voice agents.
        </p>
        {/* TODO: add one or two sentences about your story, experience or the clients you help */}
        <p>
          I like turning a messy manual process into something that runs on its own and is
          simple enough for you to understand.
        </p>
      </div>
    </BentoCard>
  );
}
