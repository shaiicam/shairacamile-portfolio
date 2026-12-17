import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { BentoCard, Eyebrow, ProjectVisual } from "@/components/site/bento";
import { PageShell } from "@/components/site/page-shell";
import { ctaHref, getProject } from "@/lib/portfolio-data";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project || !project.caseStudy) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    const title = project ? `${project.title} — Camile Espiritu` : "Project — Camile Espiritu";
    const description = project?.summary ?? "A project by Camile Espiritu.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { project } = Route.useLoaderData();
  const study = project.caseStudy!;

  return (
    <PageShell>
      <Link
        to="/projects"
        className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
        All projects
      </Link>

      <div className="mt-8 flex flex-wrap items-center gap-2">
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

      <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.02em] text-foreground">
        {project.title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        {project.subtitle}. {project.summary}
      </p>

      <div className="bento mt-10 aspect-[16/8]">
        <ProjectVisual project={project} />
      </div>

      <div className="mt-5 grid gap-4 md:gap-5 lg:grid-cols-12">
        <BentoCard className="p-7 md:p-9 lg:col-span-7">
          <Eyebrow>The problem</Eyebrow>
          <p className="mt-5 text-[15px] leading-[1.8] text-foreground/90">{study.problem}</p>
        </BentoCard>

        <BentoCard className="p-7 md:p-9 lg:col-span-5">
          <Eyebrow>Tools used</Eyebrow>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <li
                key={tool}
                className="rounded-full border border-border px-3.5 py-1.5 text-sm text-foreground"
              >
                {tool}
              </li>
            ))}
          </ul>
        </BentoCard>

        <BentoCard className="p-7 md:p-9 lg:col-span-7">
          <Eyebrow>How it works</Eyebrow>
          <ol className="mt-6 space-y-5">
            {study.workflow.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="mt-0.5 font-display text-xl leading-none text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px] leading-[1.75] text-foreground/90">{step}</p>
              </li>
            ))}
          </ol>
        </BentoCard>

        <BentoCard className="p-7 md:p-9 lg:col-span-5">
          <Eyebrow>What it delivers</Eyebrow>
          <ul className="mt-6 space-y-4">
            {study.delivers.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] leading-[1.7] text-foreground/90">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
          {study.note && (
            <p className="mt-7 border-t border-border pt-5 text-[13px] leading-relaxed text-muted-foreground">
              {study.note}
            </p>
          )}
        </BentoCard>
      </div>

      <BentoCard className="mt-5 flex flex-col items-start justify-between gap-6 p-7 md:flex-row md:items-center md:p-10">
        <h2 className="max-w-xl font-display text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.05] tracking-[-0.01em] text-foreground">
          Want something like this for <em className="italic text-accent">your business?</em>
        </h2>
        <a
          href={ctaHref}
          className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-accent px-6 py-3.5 text-[12px] uppercase tracking-[0.16em] text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5"
        >
          Book a free call
          <ArrowUpRight className="size-4" />
        </a>
      </BentoCard>
    </PageShell>
  );
}
