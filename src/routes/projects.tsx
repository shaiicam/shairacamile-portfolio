import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/site-shell";
import { ProjectsPage } from "@/components/site/projects-page";
import { SiteFooter } from "@/components/site/contact-section";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects | Shaira Camile Espiritu" },
      { name: "description", content: "AI automations, multi-step Zaps and GoHighLevel funnels, with full documentation for each build." },
    ],
  }),
  component: Projects,
});

function Projects() {
  return (
    <SiteShell>
      <ProjectsPage />
      <SiteFooter />
    </SiteShell>
  );
}
