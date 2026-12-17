import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { projects } from "@/lib/portfolio-data";

export function WorkSection() {
  return (
    <section id="work" className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.4rem)] leading-none tracking-[-0.02em] text-foreground">
            Selected work
          </h2>
          <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            <span>Three of thirty-one</span>
            <span className="hidden h-px w-16 bg-border sm:block" />
            <span>2023 — 2026</span>
          </div>
        </div>
      </Reveal>

      <div className="divide-y divide-border">
        {projects.map((project, i) => {
          const imageFirst = i % 2 === 0;
          return (
            <Reveal key={project.title}>
              <article className="grid gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-16">
                <div className={`lg:col-span-7 ${imageFirst ? "" : "lg:order-2"}`}>
                  <a
                    href={project.href}
                    className="group relative block overflow-hidden border border-border bg-secondary"
                    aria-label={`${project.title} — ${project.subtitle}`}
                  >
                    <img
                      src={project.image}
                      alt={project.alt}
                      width={1200}
                      height={900}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-foreground/0 transition-colors duration-500 group-hover:bg-foreground/10" />
                    <span className="absolute right-4 bottom-4 inline-flex size-11 items-center justify-center rounded-full bg-background text-foreground opacity-0 transition-all duration-500 group-hover:opacity-100">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </a>
                </div>

                <div className={`lg:col-span-5 ${imageFirst ? "" : "lg:order-1"}`}>
                  <div className="flex items-baseline gap-4 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                    <span className="text-accent">{project.index}</span>
                    <span className="h-px flex-1 bg-border" />
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-5 font-display text-[clamp(1.9rem,3vw,2.9rem)] leading-[1.02] tracking-[-0.02em] text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{project.subtitle}</p>

                  <p className="mt-5 max-w-md text-[14.5px] leading-[1.75] text-muted-foreground">
                    {project.blurb}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-4 border-t border-border pt-4">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {project.role}
                    </span>
                    <a
                      href={project.href}
                      className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-foreground"
                    >
                      Case study
                      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
