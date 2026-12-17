import { createFileRoute } from "@tanstack/react-router";

import { AboutCard, ServicesCard } from "@/components/site/about-section";
import { ContactSection } from "@/components/site/contact-section";
import { HeroCard, ProfileCard, ToolsCard } from "@/components/site/hero";
import { SiteNav } from "@/components/site/site-nav";
import { FeaturedProjectsCard } from "@/components/site/work-section";
import { Reveal } from "@/components/site/reveal";
import { profile } from "@/lib/portfolio-data";

const title = `${profile.name} — ${profile.role}`;
const description =
  "AI automation specialist building funnels, follow-ups and AI agents that turn leads into booked calls. Projects, services and contact.";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  knowsAbout: [
    "AI automation",
    "GoHighLevel",
    "Make",
    "n8n",
    "Sales funnels",
    "CRM automation",
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personSchema) }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen text-foreground">
      <SiteNav />
      <main className="mx-auto max-w-[1400px] px-5 pt-24 md:px-10 md:pt-32">
        <div className="grid gap-4 md:gap-5 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <HeroCard />
          </div>
          <div className="lg:col-span-4 lg:row-span-2">
            <ProfileCard />
          </div>
          <div className="lg:col-span-8">
            <ToolsCard />
          </div>

          <Reveal className="lg:col-span-12">
            <FeaturedProjectsCard />
          </Reveal>

          <Reveal className="lg:col-span-6">
            <ServicesCard />
          </Reveal>
          <Reveal className="lg:col-span-6" delay={80}>
            <AboutCard />
          </Reveal>
        </div>
      </main>
      <ContactSection />
    </div>
  );
}
