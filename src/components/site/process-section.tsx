import { steps } from "@/lib/portfolio-data";
import { Reveal } from "./reveal";

export function ProcessSection() {
  return (
    <Reveal as="section" className="pf-card pf-hov" style={{ padding: 40, display: "flex", flexDirection: "column", gap: 28 }}>
      <div className="pf-eb pf-kicker">How it works</div>
      <h2 className="pf-serif pf-h2">From messy to automatic <em className="pf-em">in three steps</em></h2>
      <div className="pf-grp" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        {steps.map((s, i) => (
          <div key={s.n} className="pf-hov pf-si" style={{ ["--i" as string]: i, display: "flex", flexDirection: "column", gap: 10, padding: "18px 16px 16px", borderRadius: 14, border: "1px solid transparent", borderTopColor: "var(--pf-accent-line)" }}>
            <span className="pf-serif" style={{ fontSize: 44, lineHeight: 1, color: "var(--pf-accent-text)" }}>{s.n}</span>
            <strong style={{ fontSize: 15, fontWeight: 600 }}>{s.title}</strong>
            <span className="pf-muted" style={{ fontSize: 14, lineHeight: 1.6 }}>{s.body}</span>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
