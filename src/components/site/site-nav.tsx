import { Link } from "@tanstack/react-router";
import { site } from "@/lib/portfolio-data";
import { Icon, MOON, SUN } from "./icon";
import { useTheme } from "./use-theme";

export function SiteNav() {
  const { dark, toggle } = useTheme();

  return (
    <header style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "26px 0 20px" }}>
      <Link to="/" style={{ display: "flex", alignItems: "baseline", gap: 12, textDecoration: "none" }}>
        <span className="pf-serif" style={{ fontSize: 26 }}>{site.name}</span>
        <span className="pf-eb pf-muted pf-hide-sm" style={{ fontSize: 10 }}>Portfolio</span>
      </Link>
      <div style={{ display: "flex", alignItems: "center", gap: 28, flexWrap: "wrap" }}>
        <nav className="pf-hide-sm" style={{ display: "flex", gap: 28, fontSize: 14 }}>
          <Link to="/projects" className="pf-muted" style={{ textDecoration: "none" }} activeProps={{ style: { color: "var(--pf-ink)" } }}>Projects</Link>
          <a href="/#services" className="pf-muted" style={{ textDecoration: "none" }}>Services</a>
          <a href="/#contact" className="pf-muted" style={{ textDecoration: "none" }}>Contact</a>
        </nav>
        <button type="button" onClick={toggle} className="pf-icon-btn" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
          <Icon d={dark ? SUN : MOON} />
        </button>
        <a href={site.bookAnchor} className="pf-btn pf-cta" style={{ minHeight: 44, padding: "0 20px" }}>Book a call ↗</a>
      </div>
    </header>
  );
}
