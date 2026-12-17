import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { BentoCard, Eyebrow, ProjectVisual } from "@/components/site/bento";
import { featuredProjects, type Project } from "@/lib/portfolio-data";

/** A project tile. Automation projects open a case study; funnels are display-only. */
export function ProjectCard({ project }: { project: Project }) {
  const body = (
    <>
      <div className="aspect-[16/10] overflow-hidden border-b border-border bg-secondary">
        <ProjectVisual
          project={project}
          className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="p-5 md:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-accent/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-accent">
            {project.status}
          </span>
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="mt-4 font-display text-2xl leading-tight tracking-[-0.01em] text-foreground md:text-[1.7rem]">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <div className="mt-5 flex items-center justify-between gap-4 border-t border-border pt-4 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          <span>{project.tools.slice(0, 3).join(" · ")}</span>
          {project.caseStudy && (
            <span className="inline-flex items-center gap-1.5 text-foreground">
              Case study
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          )}
        </div>
      </div>
    </>
  );

  if (project.caseStudy) {
    return (
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className="bento bento-link group block"
      >
        {body}
      </Link>
    );
  }
  return <article className="bento group">{body}</article>;
}

/** Home page card: the featured automation projects. */
export function FeaturedProjectsCard() {
  return (
    <BentoCard className="p-7 md:p-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Featured projects</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-none tracking-[-0.02em] text-foreground">
            Automations I've <em className="italic text-accent">built</em>
          </h2>
        </div>
        <Link
          to="/projects"
          className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-foreground"
        >
          All projects
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>

      <ul className="mt-8 divide-y divide-border">
        {featuredProjects.map((project) => (
          <li key={project.slug}>
            <Link
              to="/projects/$slug"
              params={{ slug: project.slug }}
              className="group grid gap-2 py-5 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <span className="font-display text-xl text-foreground sm:col-span-5 md:text-2xl">
                {project.title}
              </span>
              <span className="text-sm leading-relaxed text-muted-foreground sm:col-span-5">
                {project.summary}
              </span>
              <span className="hidden justify-end sm:col-span-2 sm:flex">
                <span className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                  <ArrowUpRight className="size-4" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </BentoCard>
  );
}
