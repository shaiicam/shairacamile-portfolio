import { createFileRoute } from "@tanstack/react-router";

import { AboutSection } from "@/components/site/about-section";
import { ContactSection } from "@/components/site/contact-section";
import { Hero } from "@/components/site/hero";
import { SiteNav } from "@/components/site/site-nav";
import { WorkSection } from "@/components/site/work-section";
import { profile } from "@/lib/portfolio-data";

const title = "Mira Solano — Product Designer & Front-End Engineer";
const description =
  "Portfolio of Mira Solano, a product designer and front-end engineer building calm, considered interfaces for complex products. Selected work, about and contact.";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  url: "https://mirasolano.com",
  address: { "@type": "PostalAddress", addressLocality: "Lisbon", addressCountry: "PT" },
  image: profile.portrait,
  knowsAbout: [
    "Product design",
    "Design systems",
    "Interaction design",
    "Front-end engineering",
    "Accessibility",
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
      { property: "og:image", content: profile.portrait },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: profile.portrait },
    ],
    links: [{ rel: "canonical", href: "https://mirasolano.com" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(personSchema),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main>
        <Hero />
        <WorkSection />
        <AboutSection />
      </main>
      <ContactSection />
    </div>
  );
}
