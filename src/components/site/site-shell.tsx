import type { ReactNode } from "react";
import "@/styles/portfolio.css";
import { SiteNav } from "./site-nav";
import { ChatWidget } from "./chat-widget";
import { PageConstellation } from "./page-constellation";

/** Page frame shared by Home and Projects: background, width, nav. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="pf-page">
      <div className="pf-wrap">
        <SiteNav />
        {children}
      </div>
      <PageConstellation />
      <ChatWidget />
    </div>
  );
}
