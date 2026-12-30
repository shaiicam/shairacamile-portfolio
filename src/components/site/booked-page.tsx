import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { site } from "@/lib/portfolio-data";
import { Icon } from "./icon";
import { Reveal } from "./reveal";

const CHECK = "M20 6 9 17l-5-5";

const before = [
  { n: "01", title: "Check your inbox", body: "Your confirmation and Google Meet link are on the way. Can't find them in a few minutes? Look in spam or promotions." },
  { n: "02", title: "Pick the task you want gone", body: "Jot down the one thing you'd most like to stop doing by hand. That's where we'll start." },
  { n: "03", title: "Note your current tools", body: "Your CRM, forms, spreadsheets or inbox, wherever your leads and clients live today." },
];

const cover = [
  "Walk through the task and where the hours leak",
  "Show you what it could look like running on its own",
  "Leave you with a clear plan, timeline and quote, with no pitch deck",
];

/** Shown after someone books a call. Set the calendar's "after booking" redirect to /booked. */
export function BookedPage() {
  // If GoHighLevel redirects inside the embedded calendar, open this page full-window instead.
  useEffect(() => {
    try {
      if (window.top && window.top !== window.self) window.top.location.href = window.location.href;
    } catch {
      /* cross-origin parent: stay put */
    }
  }, []);

  return (
    <>
      <section className="pf-card pf-intro" style={{ marginTop: 24, padding: "64px 40px 56px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 22, position: "relative", overflow: "hidden", isolation: "isolate" }}>
        <div className="pf-aura" aria-hidden="true" />
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, opacity: 0.9, backgroundSize: "22px 22px", WebkitMaskImage: "radial-gradient(60% 70% at 50% 0%, #000 20%, transparent 75%)", maskImage: "radial-gradient(60% 70% at 50% 0%, #000 20%, transparent 75%)", backgroundImage: "linear-gradient(var(--pf-grid) 1px, transparent 1px), linear-gradient(90deg, var(--pf-grid) 1px, transparent 1px)" }} />
        <span style={{ position: "relative", width: 76, height: 76, borderRadius: 999, background: "var(--pf-accent)", color: "var(--pf-on-accent)", display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 10px var(--pf-glow), 0 18px 50px -12px rgba(83,214,232,.8)" }}>
          <Icon d={CHECK} size={34} strokeWidth={2.4} />
        </span>
        <div className="pf-eb pf-kicker" style={{ position: "relative", justifyContent: "center" }}>Discovery call booked</div>
        <h1 className="pf-serif" style={{ position: "relative", margin: 0, fontSize: "clamp(48px, 6.4vw, 88px)", lineHeight: 1 }}>
          You're booked. <em className="pf-em">Talk soon.</em>
        </h1>
        <p className="pf-muted" style={{ position: "relative", margin: 0, fontSize: 18, lineHeight: 1.7, maxWidth: "52ch" }}>
          Thanks for making time. A confirmation with your Google Meet link is on its way to your inbox. I'm looking forward to hearing about your business.
        </p>
        <div style={{ position: "relative", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, paddingTop: 4 }}>
          {["30 minutes", "Google Meet", "Free, no obligation"].map((t) => (
            <span key={t} className="pf-eb" style={{ fontSize: 10, padding: "9px 14px", borderRadius: 999, border: "1px solid var(--pf-line)", background: "var(--pf-raise)" }}>{t}</span>
          ))}
        </div>
      </section>

      <section style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        <Reveal className="pf-card pf-hov" style={{ flex: "999 1 520px", minWidth: 0, padding: 40, display: "flex", flexDirection: "column", gap: 22 }}>
          <div className="pf-eb pf-kicker">Before our call</div>
          <h2 className="pf-serif pf-h2">Three quick things <em className="pf-em">to get ready</em></h2>
          <div className="pf-grp" style={{ display: "flex", flexDirection: "column" }}>
            {before.map((b, i) => (
              <div key={b.n} className="pf-hov pf-row pf-si" style={{ ["--i" as string]: i, display: "flex", gap: 18, alignItems: "flex-start", padding: "18px 14px", margin: "0 -14px" }}>
                <span className="pf-serif" style={{ flex: "none", fontSize: 34, lineHeight: 1, color: "var(--pf-accent-text)", minWidth: 44 }}>{b.n}</span>
                <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <strong style={{ fontSize: 16, fontWeight: 600 }}>{b.title}</strong>
                  <span className="pf-muted" style={{ fontSize: 14.5, lineHeight: 1.6 }}>{b.body}</span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <div style={{ flex: "1 1 340px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
          <Reveal className="pf-card pf-hov" style={{ padding: 36, background: "var(--pf-raise)", borderColor: "var(--pf-accent-line)", display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="pf-eb" style={{ color: "var(--pf-accent-text)" }}>What we'll cover</div>
            {cover.map((c) => (
              <span key={c} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 15, lineHeight: 1.55 }}>
                <span style={{ flex: "none", marginTop: 2, width: 20, height: 20, borderRadius: 999, background: "var(--pf-accent)", color: "var(--pf-on-accent)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon d={CHECK} size={12} strokeWidth={3} />
                </span>
                {c}
              </span>
            ))}
          </Reveal>
          <Reveal className="pf-card pf-hov" style={{ padding: 36, display: "flex", flexDirection: "column", gap: 10 }}>
            <div className="pf-eb pf-muted">Need a different time?</div>
            <p className="pf-muted" style={{ margin: 0, fontSize: 15, lineHeight: 1.65 }}>
              Use the reschedule or cancel link in your confirmation email, or reply to it and I'll sort it out.
            </p>
          </Reveal>
        </div>
      </section>

      <Reveal as="section" className="pf-card" style={{ padding: "44px 40px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 620 }}>
          <h2 className="pf-serif" style={{ margin: 0, fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: 1.05 }}>
            While you wait, <em className="pf-em">see what I've built.</em>
          </h2>
          <p className="pf-muted" style={{ margin: 0, fontSize: 15.5, lineHeight: 1.7 }}>Real workflows, Zaps and AI agents, with full documentation for each build.</p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 20 }}>
          <Link to="/projects" className="pf-btn pf-cta">Explore projects →</Link>
          <Link to="/" style={{ fontSize: 15, fontWeight: 500, textDecoration: "none" }}>Back to home</Link>
        </div>
      </Reveal>
      <span className="pf-muted" style={{ fontSize: 13, textAlign: "center" }}>Questions before the call? Email {site.email}</span>
    </>
  );
}
