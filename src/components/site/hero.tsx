import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { flow, site, tools } from "@/lib/portfolio-data";
import { Icon } from "./icon";

/** Hero intro video and its first frame (shown while it loads). */
const INTRO_VIDEO = "/videos/intro.mp4";
const INTRO_POSTER = "/images/intro-poster.jpg";

export function Hero() {
  return (
    <section style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "stretch" }}>
      <div style={{ flex: "999 1 600px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
        <div className="pf-card pf-hov" style={{ padding: "48px 40px", display: "flex", flexDirection: "column", gap: 26, flex: 1, overflow: "hidden", position: "relative", isolation: "isolate" }}>
          <div className="pf-aura" aria-hidden="true" />
          <div className="pf-intro" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <div className="pf-eb pf-muted" style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ width: 36, height: 1, background: "var(--pf-cyan)" }} />
              Camile / <span style={{ color: "var(--pf-cyan)" }}>{site.hero.kicker}</span>
            </div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 14px", borderRadius: 999, border: "1px solid var(--pf-accent-line)", fontSize: 12, color: "var(--pf-accent-text)" }}>
              <span className="pf-live" style={{ width: 7, height: 7, borderRadius: 999, background: "var(--pf-accent)" }} />
              {site.hero.badge}
            </span>
          </div>
          <h1 className="pf-serif pf-intro" style={{ animationDelay: ".1s", margin: 0, fontSize: "clamp(44px, 5.2vw, 72px)", lineHeight: 1.02 }}>
            {site.hero.headline} <em className="pf-em">{site.hero.headlineEm}</em>
          </h1>
          <p className="pf-intro pf-muted" style={{ animationDelay: ".2s", margin: 0, fontSize: 17, lineHeight: 1.75, maxWidth: "56ch" }}>{site.hero.sub}</p>
          <div className="pf-intro" style={{ animationDelay: ".3s", display: "flex", flexWrap: "wrap", alignItems: "center", gap: 22 }}>
            <a href={site.bookAnchor} className="pf-btn pf-cta">Discuss a project ↗</a>
            <Link to="/projects" style={{ fontSize: 15, fontWeight: 500, textDecoration: "none" }}>Explore my work →</Link>
          </div>
          <p className="pf-muted" style={{ margin: 0, fontSize: 14, lineHeight: 1.7 }}>{site.hero.proof}</p>
        </div>

        <div className="pf-card pf-hov" style={{ padding: "24px 0 26px", overflow: "hidden" }}>
          <div className="pf-eb pf-muted" style={{ padding: "0 40px 16px" }}>Tools I work with</div>
          <div style={{ overflow: "hidden" }}>
            <div className="pf-track">
              {[...tools, ...tools].map((t, i) => (
                <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 36, paddingRight: 36 }} aria-hidden={i >= tools.length}>
                  <span style={{ color: "var(--pf-cyan)", fontSize: 16 }} aria-hidden="true">✳</span>
                  <span className="pf-serif" style={{ fontSize: 28, whiteSpace: "nowrap" }}>{t}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ProfileCard />
    </section>
  );
}

// Workflow side shows for 12s; the video side holds for the full 24s intro video.
const WORKFLOW_MS = 12000;
const VIDEO_MS = 24000;

function ProfileCard() {
  const [flipped, setFlipped] = useState(true);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(rm.matches);
    sync();
    rm.addEventListener("change", sync);
    return () => rm.removeEventListener("change", sync);
  }, []);
  // Flip on its own (12s workflow, 24s video). A click changes `flipped`, which restarts the countdown.
  useEffect(() => {
    if (still) return;
    const t = window.setTimeout(() => setFlipped((f) => !f), flipped ? WORKFLOW_MS : VIDEO_MS);
    return () => window.clearTimeout(t);
  }, [flipped, still]);
  const flipBtn: CSSProperties = { minHeight: 40, padding: "0 14px", borderRadius: 999, background: "transparent", color: "var(--pf-ink)", fontFamily: "inherit", fontSize: 10, cursor: "pointer", whiteSpace: "nowrap" };

  return (
    <div style={{ flex: "1 1 340px", minWidth: 0, display: "flex" }}>
      <div className="pf-card pf-hov" style={{ width: "100%", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {!flipped ? (
          <div className="pf-face" style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 22px", borderBottom: "1px solid var(--pf-line)" }}>
              <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>Issue 01 · Automation</span>
              <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>Profile</span>
            </div>
            <div style={{ position: "relative", flex: 1, minHeight: 300, display: "flex", background: "linear-gradient(160deg, #1A3A63, #071329)" }}>
              {/* Intro video: 24s silent loop; this side of the card stays up for the whole video. */}
              <video
                key={still ? "still" : "auto"}
                src={INTRO_VIDEO}
                poster={INTRO_POSTER}
                autoPlay={!still}
                controls={still}
                muted
                loop
                playsInline
                aria-label={`Intro video: ${site.name}, AI automation specialist`}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", display: "block", background: "#071329" }}
              />
            </div>
            <div style={{ padding: "22px 22px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="pf-serif" style={{ fontSize: 46, lineHeight: 0.95 }}>
                Camile <em className="pf-em">Espiritu</em>
              </span>
              <span className="pf-eb pf-muted" style={{ fontSize: 10, lineHeight: 1.8 }}>{site.role} · {site.location}</span>
              <div style={{ marginTop: 6, paddingTop: 14, borderTop: "1px solid var(--pf-line)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <em className="pf-serif pf-muted" style={{ fontSize: 19 }}>Messy manual work, made simple.</em>
                <button type="button" onClick={() => setFlipped(true)} className="pf-eb" style={{ ...flipBtn, border: "1px solid var(--pf-line)" }}>Blueprint ↻</button>
              </div>
            </div>
            {!still && <div className="pf-timer" aria-hidden="true" style={{ marginTop: "auto" }} />}
          </div>
        ) : (
          <div className="pf-face pf-force-dark pf-bp" style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1, padding: "18px 20px", color: "var(--pf-ink)" }}>
            <div className="pf-mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--pf-cyan)" }}>
              <span>SYS-01 / Lead → Booked call</span>
              <span>Rev. A</span>
            </div>
            <FlowDiagram />
            <div className="pf-mono pf-muted" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6, fontSize: 9.5, borderTop: "1px dashed var(--pf-accent-line)", paddingTop: 12 }}>
              <span>Runs<br /><b style={{ color: "var(--pf-ink)" }}>24/7</b></span>
              <span>Copy-paste<br /><b style={{ color: "var(--pf-ink)" }}>None</b></span>
              <span>Leads logged<br /><b style={{ color: "var(--pf-ink)" }}>Every one</b></span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="pf-mono pf-muted" style={{ fontSize: 10 }}>Scale 1:1 · Drawn by C.E.</span>
              <button type="button" onClick={() => setFlipped(false)} className="pf-eb" style={{ ...flipBtn, border: "1px solid var(--pf-accent-line)" }}>Profile ↻</button>
            </div>
            {!still && <div className="pf-timer" aria-hidden="true" style={{ margin: "auto -20px -18px" }} />}
          </div>
        )}
      </div>
    </div>
  );
}

function FlowDiagram() {
  return (
    <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="pf-wire" aria-hidden="true" style={{ position: "absolute", left: 31, top: 28, bottom: 28, width: 2, background: "var(--pf-line)" }} />
      <div className="pf-pulse" aria-hidden="true" style={{ position: "absolute", left: 26, top: 20, width: 12, height: 12, borderRadius: 999, background: "var(--pf-accent)", boxShadow: "0 0 0 5px var(--pf-glow)", zIndex: 2 }} />
      {flow.map((f, i) => (
        <div key={f.title} className="pf-node" style={{ position: "relative", display: "flex", alignItems: "center", gap: 14, padding: "12px 14px 12px 10px", borderRadius: 14, border: "1px dashed var(--pf-accent-line)", background: "rgba(7,19,41,.72)", animationDelay: `${0.15 + i * 0.15}s, ${f.delay}` }}>
          <span style={{ flex: "none", width: 44, height: 44, borderRadius: 10, border: "1px solid var(--pf-accent-line)", background: "#071329", color: "var(--pf-cyan)", display: "inline-flex", alignItems: "center", justifyContent: "center", zIndex: 3 }}>
            <Icon d={f.icon} size={20} strokeWidth={1.7} />
          </span>
          <span style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
            <span className="pf-mono" style={{ fontSize: 10, color: "var(--pf-cyan)" }}>{f.code}</span>
            <strong style={{ fontSize: 15, fontWeight: 600 }}>{f.title}</strong>
            <span className="pf-muted" style={{ fontSize: 13, lineHeight: 1.4 }}>{f.body}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
