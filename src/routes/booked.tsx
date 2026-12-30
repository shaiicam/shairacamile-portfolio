import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/site-shell";
import { BookedPage } from "@/components/site/booked-page";
import { SiteFooter } from "@/components/site/contact-section";

export const Route = createFileRoute("/booked")({
  head: () => ({
    meta: [
      { title: "You're booked | Shaira Camile Espiritu" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Booked,
});

function Booked() {
  return (
    <SiteShell>
      <BookedPage />
      <SiteFooter />
    </SiteShell>
  );
}
