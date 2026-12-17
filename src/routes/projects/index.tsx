import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { Eyebrow } from "@/components/site/bento";
import { PageShell } from "@/components/site/page-shell";
import { ProjectCard } from "@/components/site/work-section";
import { filterChips, projects } from "@/lib/portfolio-data";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects — Camile Espiritu" },
      {
        name: "description",
        content:
          "AI automation projects and funnel designs by Camile Espiritu, built with Make, n8n, GoHighLevel and AI agents.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <PageShell>
      <Eyebrow>Projects</Eyebrow>
      <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.02em] text-foreground">
        Work across <em className="italic text-accent">industries</em>
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
        AI automations and funnels for different kinds of businesses. Pick an industry to see work
        like yours.
      </p>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filterChips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => setActive(chip)}
            aria-pressed={active === chip}
            className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors ${
              active === chip
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
            }`}
          >
            {chip}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-10 text-muted-foreground">No projects in this category yet.</p>
      )}
    </PageShell>
  );
}
