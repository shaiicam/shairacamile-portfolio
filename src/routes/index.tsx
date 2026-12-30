import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/site-shell";
import { Hero } from "@/components/site/hero";
import { WorkSection } from "@/components/site/work-section";
import { DemoSection } from "@/components/site/demo-section";
import { AboutSection } from "@/components/site/about-section";
import { ProcessSection } from "@/components/site/process-section";
import { ContactSection } from "@/components/site/contact-section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shaira Camile Espiritu | AI Automation Specialist" },
      { name: "description", content: "I build AI agents, workflow automation and CRM systems that help businesses reduce manual work and book more calls." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteShell>
      <Hero />
      <WorkSection />
      <DemoSection />
      <AboutSection />
      <ProcessSection />
      <ContactSection />
    </SiteShell>
  );
}
