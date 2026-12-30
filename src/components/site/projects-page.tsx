import type React from "react";
import { useEffect, useState } from "react";
import { defaultStats, filters, projects, site, type Project } from "@/lib/portfolio-data";
import { CheckIcon, Icon } from "./icon";
import { Reveal } from "./reveal";

const LINK_ICON = "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7";

function typeStyle(t: Project["type"]) {
  return t === "Zapier build"
    ? { background: "var(--pf-accent)", color: "var(--pf-on-accent)" }
    : { background: "var(--pf-cyan-soft)", color: "var(--pf-cyan)" };
}

export function ProjectsPage() {
  const [sel, setSel] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const shown = projects.map((p, i) => ({ p, i })).filter(({ p }) => sel === "All" || p.cats.includes(sel));

  return (
    <>
      <section className="pf-intro" style={{ display: "flex", flexDirection: "column", gap: 20, paddingTop: 40 }}>
        <div className="pf-eb pf-kicker">Projects</div>
        <h1 className="pf-serif" style={{ margin: 0, fontSize: "clamp(48px, 6vw, 80px)", lineHeight: 1 }}>
          Work across <em className="pf-em">industries</em>
        </h1>
        <p className="pf-muted" style={{ margin: 0, fontSize: 17, lineHeight: 1.7, maxWidth: "62ch" }}>
          AI automations, multi-step Zaps and funnels for different kinds of businesses, sorted by platform and industry. Pick a filter to see work like yours.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, paddingTop: 8 }}>
          {filters.map((f, fi) => {
            const on = f === sel;
            const count = f === "All" ? projects.length : projects.filter((p) => p.cats.includes(f)).length;
            return (
              <button key={f} type="button" onClick={() => setSel(f)} aria-pressed={on} className="pf-eb pf-pop"
                style={{ ["--i" as string]: fi, minHeight: 40, padding: "0 16px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", border: `1px solid ${on ? "var(--pf-accent)" : "var(--pf-line)"}`, background: on ? "var(--pf-accent)" : "transparent", color: on ? "var(--pf-on-accent)" : "var(--pf-ink)" }}>
                {f} <span style={{ opacity: 0.7, paddingLeft: 4 }}>{count}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="pf-grp" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))", gap: 20, marginTop: 8 }}>
        {shown.map(({ p, i }) => (
          <Reveal as="article" key={p.title} className="pf-hov" style={{ cursor: "pointer", display: "flex", flexDirection: "column", background: "var(--pf-surface)", border: "1px solid var(--pf-line)", borderRadius: 20, overflow: "hidden" }}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Open documentation: ${p.title}`} style={{ position: "absolute", inset: 0, zIndex: 2, border: 0, borderRadius: 20, background: "transparent", cursor: "pointer" }} />
            <CardArt p={p} idx={i} />
            <div style={{ padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <span className="pf-eb" style={{ fontSize: 10, padding: "6px 12px", borderRadius: 999, ...typeStyle(p.type) }}>{p.type}</span>
                {p.cats.slice(0, 1).map((c) => (
                  <span key={c} className="pf-eb pf-muted" style={{ fontSize: 10, padding: "6px 12px", borderRadius: 999, border: "1px solid var(--pf-line)" }}>{c}</span>
                ))}
              </div>
              <h2 className="pf-serif" style={{ margin: 0, fontSize: 30, lineHeight: 1.08 }}>{p.title}</h2>
              <p className="pf-muted" style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>{p.body}</p>
              <div style={{ marginTop: "auto", paddingTop: 16, borderTop: "1px solid var(--pf-line)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>{p.tools}</span>
                <span className="pf-eb" style={{ fontSize: 10, color: "var(--pf-accent-text)", whiteSpace: "nowrap" }}>{p.type === "Funnel design" ? "View funnel →" : "Case study →"}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <Reveal as="section" style={{ marginTop: 32, padding: "48px 40px", borderRadius: 20, border: "1px solid var(--pf-accent-line)", background: "var(--pf-surface)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 640 }}>
          <h2 className="pf-serif" style={{ margin: 0, fontSize: "clamp(34px, 4vw, 52px)", lineHeight: 1.02 }}>
            Don't see your use case? <em className="pf-em">Tell me the task.</em>
          </h2>
          <p className="pf-muted" style={{ margin: 0, fontSize: 16, lineHeight: 1.7 }}>If it's repetitive and lives in your inbox, CRM or spreadsheets, it can probably run itself.</p>
        </div>
        <a href={site.bookAnchor} className="pf-btn pf-cta">Book a free strategy call ↗</a>
      </Reveal>

      {open !== null && <DocModal p={projects[open]} num={open + 1} onClose={() => setOpen(null)} />}
    </>
  );
}

function CardArt({ p, idx }: { p: Project; idx: number }) {
  if (p.img && p.img2) {
    return (
      <div style={{ height: 210, padding: "18px 18px 0", background: "var(--pf-art)", borderBottom: "1px solid var(--pf-line)", boxSizing: "border-box" }}>
        <div className="pf-flipbox">
          <div className="pf-flipin" style={{ ["--i" as string]: idx } as React.CSSProperties}>
            <div className="pf-fface">
              <span className="pf-ftag">{p.tag1 ?? "Funnel"}</span>
              <img src={p.img} alt={p.alt ?? ""} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", borderRadius: "10px 10px 0 0", background: "#fff" }} />
            </div>
            <div className="pf-fface pf-back">
              <span className="pf-ftag">{p.tag2 ?? `Automation · ${p.flow}`}</span>
              <img src={p.img2} alt={p.alt2 ?? ""} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", borderRadius: "10px 10px 0 0", background: "#fff" }} />
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (p.img) {
    return (
      <div style={{ height: 210, padding: "18px 18px 0", background: "var(--pf-art)", borderBottom: "1px solid var(--pf-line)", boxSizing: "border-box" }}>
        <img src={p.img} alt={p.alt ?? ""} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", borderRadius: "10px 10px 0 0", background: "#fff" }} />
      </div>
    );
  }
  return (
    <div style={{ height: 210, background: "var(--pf-art)", borderBottom: "1px solid var(--pf-line)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
      <span style={{ width: 48, height: 48, borderRadius: 999, border: "1px solid var(--pf-line)", color: "var(--pf-cyan)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
        <Icon d={LINK_ICON} size={20} />
      </span>
      <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>{p.tools}</span>
    </div>
  );
}

function DocModal({ p, num, onClose }: { p: Project; num: number; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const stats = p.stats ?? defaultStats;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <button type="button" onClick={onClose} aria-label="Close case study" style={{ position: "absolute", inset: 0, border: 0, background: "rgba(3,8,20,.74)", backdropFilter: "blur(6px)", cursor: "pointer" }} />
      <div className="pf-docin" role="dialog" aria-modal="true" aria-label={p.title}
        style={{ position: "relative", width: "100%", maxWidth: 1120, maxHeight: "calc(100vh - 48px)", display: "flex", flexDirection: "column", overflow: "hidden", background: "var(--pf-surface)", color: "var(--pf-ink)", border: "1px solid var(--pf-accent-line)", borderRadius: 22, boxShadow: "0 40px 120px -30px rgba(0,0,0,.75)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "14px 18px 14px 24px", borderBottom: "1px solid var(--pf-line)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span className="pf-eb" style={{ fontSize: 10, padding: "6px 12px", borderRadius: 999, ...typeStyle(p.type) }}>{p.type}</span>
            <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>#{String(num).padStart(3, "0")}</span>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="pf-icon-btn" style={{ fontSize: 20 }}>×</button>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", overflowY: "auto", flex: 1, minHeight: 0 }}>
          <div style={{ flex: "1 1 360px", minWidth: 0, padding: 28, borderRight: "1px solid var(--pf-line)", display: "flex", flexDirection: "column", gap: 20, boxSizing: "border-box" }}>
            {p.img ? (
              <div style={{ padding: "14px 14px 0", borderRadius: 16, background: "var(--pf-art)", border: "1px solid var(--pf-line)" }}>
                <img src={p.img} alt={p.alt ?? ""} style={{ display: "block", width: "100%", aspectRatio: "16 / 10", objectFit: "cover", objectPosition: "top center", borderRadius: "10px 10px 0 0", background: "#fff" }} />
              </div>
            ) : (
              <div style={{ aspectRatio: "16 / 10", borderRadius: 16, background: "var(--pf-art)", border: "1px solid var(--pf-line)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>{p.tools}</span>
              </div>
            )}
            {p.img2 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span className="pf-eb" style={{ fontSize: 10, color: "var(--pf-cyan)" }}>{p.label2 ?? `The automation behind it · ${p.flow}`}</span>
                <div style={{ padding: "14px 14px 0", borderRadius: 16, background: "var(--pf-art)", border: "1px solid var(--pf-line)" }}>
                  <img src={p.img2} alt={p.alt2 ?? ""} loading="lazy" style={{ display: "block", width: "100%", aspectRatio: "1200 / 918", objectFit: "cover", objectPosition: "top center", borderRadius: "10px 10px 0 0", background: "#fff" }} />
                </div>
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <h2 className="pf-serif" style={{ margin: 0, fontSize: 38, lineHeight: 1.05 }}>{p.title}</h2>
              <span style={{ width: 48, height: 3, borderRadius: 3, background: "var(--pf-accent)" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
              {stats.map((s) => (
                <div key={s.label} style={{ padding: 16, borderRadius: 14, background: "var(--pf-raise)", border: "1px solid var(--pf-line)", display: "flex", flexDirection: "column", gap: 6 }}>
                  <span className="pf-serif" style={{ fontSize: 26, lineHeight: 1.1, color: "var(--pf-accent-text)" }}>{s.value}</span>
                  <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>{s.label}</span>
                </div>
              ))}
            </div>
            <div style={{ padding: 18, borderRadius: 14, border: "1px solid var(--pf-line)", display: "flex", flexDirection: "column", gap: 8 }}>
              <span className="pf-eb" style={{ color: "var(--pf-accent-text)" }}>Problem solved</span>
              <p className="pf-muted" style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>{p.problem}</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="pf-eb">Key features</span>
              {p.features.map((f) => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", borderRadius: 12, border: "1px solid var(--pf-line)", fontSize: 14 }}>
                  <CheckIcon /> {f}
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: "2 1 480px", minWidth: 0, padding: "28px 36px 36px", display: "flex", flexDirection: "column", gap: 22, boxSizing: "border-box" }}>
            <div className="pf-eb pf-muted" style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ width: 36, height: 3, borderRadius: 3, background: "var(--pf-accent)" }} />
              Documentation
            </div>
            <h3 className="pf-serif" style={{ margin: "-6px 0 0", fontSize: 44, lineHeight: 1 }}>{p.title}</h3>
            <h4 className="pf-dh">Overview</h4>
            <p className="pf-muted" style={{ margin: "-8px 0 0", fontSize: 16, lineHeight: 1.7 }}>{p.overview}</p>
            <h4 className="pf-dh">Workflow structure</h4>
            {p.steps.map((s, j) => (
              <div key={s.t} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <strong className="pf-eb" style={{ fontSize: 12 }}>{j + 1}. {s.t}</strong>
                {s.p.map((pt) => (
                  <div key={pt} className="pf-muted" style={{ display: "flex", gap: 12, alignItems: "baseline", fontSize: 15, lineHeight: 1.6 }}>
                    <span style={{ flex: "none", width: 6, height: 6, borderRadius: 999, background: "var(--pf-accent)", transform: "translateY(-2px)" }} />
                    {pt}
                  </div>
                ))}
              </div>
            ))}
            <h4 className="pf-dh">Business value</h4>
            {p.value.map((v) => (
              <div key={v} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 15, lineHeight: 1.6 }}>
                <CheckIcon /> {v}
              </div>
            ))}
            <h4 className="pf-dh">Tools used</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {p.toolList.map((t) => (
                <span key={t} className="pf-eb" style={{ fontSize: 10, padding: "8px 14px", borderRadius: 999, border: "1px solid var(--pf-line)" }}>{t}</span>
              ))}
            </div>
            <div style={{ marginTop: 8, padding: 22, borderRadius: 16, background: "var(--pf-raise)", border: "1px solid var(--pf-accent-line)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
              <span className="pf-serif" style={{ fontSize: 24 }}>Want this built for your business?</span>
              <a href={site.bookAnchor} className="pf-btn pf-cta" style={{ minHeight: 46, padding: "0 22px" }}>Book a call ↗</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
