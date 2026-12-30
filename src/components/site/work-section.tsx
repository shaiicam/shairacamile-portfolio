import { Link } from "@tanstack/react-router";
import { featuredTitles, projects } from "@/lib/portfolio-data";
import { Reveal } from "./reveal";

export function WorkSection() {
  const featured = featuredTitles.map((t) => projects.find((p) => p.title === t)).filter((p): p is (typeof projects)[number] => Boolean(p));

  return (
    <Reveal as="section" className="pf-card pf-hov" style={{ padding: 40, display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="pf-eb pf-kicker">Featured projects</div>
          <h2 className="pf-serif" style={{ margin: 0, fontSize: "clamp(36px, 4vw, 52px)", lineHeight: 1 }}>
            Automations I've <em className="pf-em">built</em>
          </h2>
        </div>
        <Link to="/projects" className="pf-eb" style={{ textDecoration: "none" }}>All projects →</Link>
      </div>
      <div className="pf-grp" style={{ display: "flex", flexDirection: "column" }}>
        {featured.map((p, i) => (
          <Link key={p.title} to="/projects" className="pf-hov pf-row pf-si" style={{ ["--i" as string]: i, display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 32px", padding: "22px 16px", margin: "0 -16px", textDecoration: "none" }}>
            <span style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: 6 }}>
              <span className="pf-eb" style={{ fontSize: 10, color: "var(--pf-accent-text)" }}>{p.tools}</span>
              <span className="pf-serif" style={{ fontSize: 27, lineHeight: 1.1 }}>{p.title}</span>
            </span>
            <span className="pf-muted" style={{ flex: "1 1 340px", fontSize: 15, lineHeight: 1.6 }}>{p.body}</span>
            <span style={{ flex: "none", width: 40, height: 40, borderRadius: 999, border: "1px solid var(--pf-line)", display: "inline-flex", alignItems: "center", justifyContent: "center" }} aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </Reveal>
  );
}
