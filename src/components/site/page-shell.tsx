import type { ReactNode } from "react";

import { ContactSection } from "@/components/site/contact-section";
import { SiteNav } from "@/components/site/site-nav";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <SiteNav />
      <main className="mx-auto max-w-[1400px] px-5 pt-24 md:px-10 md:pt-32">{children}</main>
      <ContactSection />
    </div>
  );
}
