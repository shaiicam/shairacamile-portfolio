import { createFileRoute } from "@tanstack/react-router";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BentoCard, Eyebrow, serviceIcons } from "@/components/site/bento";
import { PageShell } from "@/components/site/page-shell";
import { faqs, process, profile, services } from "@/lib/portfolio-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Camile Espiritu" },
      {
        name: "description",
        content:
          "AI agents, workflow automation, CRM and pipeline setup, funnels and onboarding systems for service businesses, coaches, agencies and consultants.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <PageShell>
      <Eyebrow>Services</Eyebrow>
      <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.02em] text-foreground">
        Stop losing leads. Build the system that <em className="italic text-accent">closes them.</em>
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
        I don't just build pages. I build connected systems that capture leads, follow up quickly,
        and help you book more calls. Who I work with: {profile.audience.toLowerCase()}
      </p>

      <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = serviceIcons[service.icon];
          return (
            <BentoCard key={service.title} className="p-7">
              <span className="inline-flex size-11 items-center justify-center rounded-full border border-border text-accent">
                <Icon className="size-5" />
              </span>
              <h2 className="mt-5 font-display text-2xl leading-tight text-foreground">
                {service.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
            </BentoCard>
          );
        })}
      </div>

      <section className="mt-24">
        <Eyebrow>My process</Eyebrow>
        <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3.2rem)] leading-none tracking-[-0.02em] text-foreground">
          From first call to <em className="italic text-accent">launch</em>
        </h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-4">
          {process.map((item) => (
            <li key={item.step}>
              <BentoCard className="h-full p-7">
                <span className="font-display text-3xl text-accent">{item.step}</span>
                <h3 className="mt-4 text-lg text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </BentoCard>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(1.9rem,3.6vw,3.2rem)] leading-none tracking-[-0.02em] text-foreground">
            Your burning <em className="italic text-accent">questions</em>
          </h2>
        </div>
        <div className="lg:col-span-8">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`faq-${i}`}>
                <AccordionTrigger className="text-left text-base text-foreground">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </PageShell>
  );
}
