import { useEffect, useState } from "react";
import { services, site, type Service } from "@/lib/portfolio-data";
import { CheckIcon, Icon } from "./icon";
import { Reveal } from "./reveal";

export function AboutSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="services" style={{ display: "flex", flexWrap: "wrap", gap: 20, scrollMarginTop: 24 }}>
      <Reveal className="pf-card pf-hov" style={{ flex: "1 1 460px", minWidth: 0, padding: 40, display: "flex", flexDirection: "column", gap: 22 }}>
        <div className="pf-eb pf-kicker">What I build</div>
        <h2 className="pf-serif pf-h2">Systems that <em className="pf-em">run themselves</em></h2>
        <p className="pf-muted" style={{ margin: "-8px 0 0", fontSize: 15, lineHeight: 1.7 }}>
          Practical systems for service businesses, coaches, agencies and consultants. Pick the bottleneck and I'll build what removes it.
        </p>
        <div className="pf-grp" style={{ display: "flex", flexDirection: "column" }}>
          {services.map((s, i) => (
            <button key={s.title} type="button" onClick={() => setOpen(i)} className="pf-hov pf-row pf-si" aria-label={`See details: ${s.title}`}
              style={{ ["--i" as string]: i, display: "flex", gap: 16, alignItems: "flex-start", padding: "16px 14px", margin: "0 -14px", background: "transparent", color: "inherit", font: "inherit", textAlign: "left", cursor: "pointer" }}>
              <span style={{ flex: "none", width: 36, height: 36, borderRadius: 999, border: "1px solid var(--pf-line)", color: "var(--pf-cyan)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <Icon d={s.icon} size={16} />
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1, minWidth: 0 }}>
                <strong style={{ fontSize: 15, fontWeight: 600 }}>{s.title}</strong>
                <span className="pf-muted" style={{ fontSize: 14, lineHeight: 1.55 }}>{s.hook}</span>
              </span>
              <span className="pf-mono" style={{ flex: "none", alignSelf: "center", fontSize: 10, color: "var(--pf-accent-text)" }}>{s.num} →</span>
            </button>
          ))}
        </div>
        <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>Click a service to see what's included</span>
      </Reveal>

      <div style={{ flex: "1 1 460px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
        <Reveal className="pf-card pf-hov" style={{ padding: 40, display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="pf-eb pf-kicker">About</div>
          <h2 className="pf-serif pf-h2">Messy manual work, <em className="pf-em">made simple</em></h2>
          <p className="pf-muted" style={{ margin: 0, fontSize: 15, lineHeight: 1.75 }}>
            I'm an AI automation specialist based in the Philippines. I started in GoHighLevel, building funnels, CRM pipelines and follow-up workflows, and now build AI-powered systems with n8n, Make, Zapier and voice agents.
          </p>
          <p className="pf-muted" style={{ margin: 0, fontSize: 15, lineHeight: 1.75 }}>
            I don't hand you a zap and disappear. You get a documented build your team can read, reuse across clients, and hand to the next hire.
          </p>
        </Reveal>
        <Reveal className="pf-card pf-hov" style={{ padding: "32px 40px", background: "var(--pf-raise)", borderColor: "var(--pf-accent-line)", display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="pf-eb" style={{ color: "var(--pf-accent-text)" }}>The short version</div>
          <p className="pf-serif" style={{ margin: 0, fontSize: 32, lineHeight: 1.15 }}>
            Not another tool to manage. <em className="pf-em">A system that runs.</em>
          </p>
        </Reveal>
      </div>

      {open !== null && <ServiceModal s={services[open]} onClose={() => setOpen(null)} />}
    </section>
  );
}

function ServiceModal({ s, onClose }: { s: Service; onClose: () => void }) {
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

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <button type="button" onClick={onClose} aria-label="Close" style={{ position: "absolute", inset: 0, border: 0, background: "rgba(3,8,20,.74)", backdropFilter: "blur(6px)", cursor: "pointer" }} />
      <div className="pf-docin" role="dialog" aria-modal="true" aria-label={s.title}
        style={{ position: "relative", width: "100%", maxWidth: 980, maxHeight: "calc(100vh - 48px)", display: "flex", flexDirection: "column", overflow: "hidden", background: "var(--pf-surface)", color: "var(--pf-ink)", border: "1px solid var(--pf-accent-line)", borderRadius: 22, boxShadow: "0 40px 120px -30px rgba(0,0,0,.75)" }}>
        <button type="button" onClick={onClose} aria-label="Close" className="pf-icon-btn" style={{ position: "absolute", top: 16, right: 16, zIndex: 2, fontSize: 20, background: "var(--pf-surface)" }}>×</button>

        <div style={{ display: "flex", flexWrap: "wrap", overflowY: "auto", flex: 1, minHeight: 0 }}>
          {/* left: big number, category, tool list (JP style) */}
          <div style={{ flex: "1 1 240px", minWidth: 0, padding: "36px 32px", borderRight: "1px solid var(--pf-line)", display: "flex", flexDirection: "column", gap: 18, background: "var(--pf-raise)", boxSizing: "border-box" }}>
            <span className="pf-serif" style={{ fontSize: 120, lineHeight: 0.85, color: "transparent", WebkitTextStroke: "1.5px var(--pf-accent-text)" }}>{s.num}</span>
            <span className="pf-eb" style={{ color: "var(--pf-accent-text)", letterSpacing: ".3em" }}>{s.category}</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 18, borderTop: "1px solid var(--pf-line)" }}>
              <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>Tools</span>
              {s.tools.map((t) => (
                <span key={t} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14 }}>
                  <span style={{ width: 6, height: 6, borderRadius: 999, background: "var(--pf-accent)" }} />
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* right: detail (jepoy style) */}
          <div style={{ flex: "3 1 440px", minWidth: 0, padding: "36px 40px 32px", display: "flex", flexDirection: "column", gap: 20, boxSizing: "border-box" }}>
            <span className="pf-mono" style={{ alignSelf: "flex-start", fontSize: 10, padding: "5px 10px", borderRadius: 6, background: "var(--pf-accent)", color: "var(--pf-on-accent)", fontWeight: 700 }}>Service {s.num}</span>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <h3 className="pf-serif" style={{ margin: 0, fontSize: "clamp(34px, 4vw, 46px)", lineHeight: 1, paddingRight: 48 }}>{s.title}</h3>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.55 }}>{s.hook}</p>
              <p className="pf-mono" style={{ margin: 0, fontSize: 11, lineHeight: 1.8, color: "var(--pf-accent-text)", fontWeight: 600 }}>Works with · {s.works.join(" · ")}</p>
            </div>
            <p className="pf-muted" style={{ margin: 0, fontSize: 15.5, lineHeight: 1.75 }}>{s.description}</p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, paddingTop: 20, borderTop: "1px solid var(--pf-line)" }}>
              <span className="pf-mono" style={{ fontSize: 11, fontWeight: 700 }}>What it includes</span>
              {s.includes.map((x) => (
                <span key={x} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 15, lineHeight: 1.5 }}><CheckIcon /> {x}</span>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, paddingTop: 20, borderTop: "1px solid var(--pf-line)" }}>
              <span className="pf-mono" style={{ fontSize: 11, fontWeight: 700 }}>How I set it up</span>
              {s.setup.map((x, i) => (
                <span key={x} style={{ display: "flex", gap: 12, alignItems: "center", fontSize: 15, lineHeight: 1.5 }}>
                  <span style={{ flex: "none", width: 26, height: 26, borderRadius: 999, background: "var(--pf-accent)", color: "var(--pf-on-accent)", fontSize: 12, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16, padding: "16px 24px 16px 32px", borderTop: "1px solid var(--pf-line)", background: "var(--pf-raise)" }}>
          <span className="pf-mono pf-muted" style={{ fontSize: 10 }}>{s.works.slice(0, 3).join(" · ")}</span>
          <a href={site.bookAnchor} onClick={onClose} className="pf-btn pf-cta" style={{ minHeight: 46, padding: "0 22px" }}>Book a call ↗</a>
        </div>
      </div>
    </div>
  );
}
