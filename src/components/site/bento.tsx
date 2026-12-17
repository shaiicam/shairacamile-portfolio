import type { ReactNode } from "react";
import {
  Bot,
  CalendarCheck,
  Filter,
  Layers,
  UserPlus,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import type { Project } from "@/lib/portfolio-data";

export const serviceIcons: Record<string, LucideIcon> = {
  bot: Bot,
  workflow: Workflow,
  layers: Layers,
  funnel: Filter,
  calendar: CalendarCheck,
  user: UserPlus,
};

export function BentoCard({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("bento", className)}>{children}</div>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-accent",
        className,
      )}
    >
      <span className="h-px w-8 bg-accent" />
      {children}
    </div>
  );
}

/** Shows the project's screenshot, or a clean placeholder until one is added. */
export function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.alt}
        loading="lazy"
        className={cn("size-full object-cover", className)}
      />
    );
  }

  const Icon = project.kind === "funnel" ? Filter : Workflow;
  return (
    <div
      role="img"
      aria-label={project.alt}
      className={cn(
        "flex size-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_30%_20%,oklch(0.38_0.13_262/0.7),transparent_65%)] p-6 text-center",
        className,
      )}
    >
      <span className="inline-flex size-12 items-center justify-center rounded-full border border-border bg-background/40 text-accent">
        <Icon className="size-5" />
      </span>
      <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
        {project.tools.slice(0, 3).join(" · ")}
      </span>
    </div>
  );
}
