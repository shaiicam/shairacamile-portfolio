import { site } from "@/lib/portfolio-data";
import { Reveal } from "./reveal";

export function ContactSection() {
  return (
    <>
      <Reveal as="section" id="contact" style={{ marginTop: 40, paddingTop: 56, borderTop: "1px solid var(--pf-line)", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "40px 56px", scrollMarginTop: 24 }}>
        <div style={{ flex: "1 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24, alignSelf: "center" }}>
          <div className="pf-eb pf-kicker">Got a workflow that needs fixing?</div>
          <h2 className="pf-serif" style={{ margin: 0, fontSize: "clamp(42px, 5.4vw, 72px)", lineHeight: 1 }}>
            Ready to stop leaving <em className="pf-em">money</em> on the table?
          </h2>
          <p className="pf-muted" style={{ margin: 0, fontSize: 17, lineHeight: 1.7, maxWidth: "58ch" }}>
            No more manual follow-up. Tell me the task you hate doing every week, and in a free strategy call we'll map out what to automate first: which tools, what it costs, and how long the build takes.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 24 }}>
            <a href="#book" className="pf-btn pf-cta">Book a free strategy call ↗</a>
            <a href={`mailto:${site.email}`} style={{ fontSize: 15, textDecoration: "none" }}>{site.email}</a>
          </div>
        </div>
        <BookingCard />
      </Reveal>
      <SiteFooter />
    </>
  );
}

export function SiteFooter() {
  return (
    <footer style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, marginTop: 40, paddingTop: 24, borderTop: "1px solid var(--pf-line)" }}>
      <span className="pf-eb pf-muted" style={{ fontSize: 10, display: "flex", gap: 16 }}>
        {site.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>{s.label}</a>
        ))}
      </span>
      <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>© {new Date().getFullYear()} {site.name} · {site.location}</span>
    </footer>
  );
}

/** The real GoHighLevel booking calendar, inside the branded Discovery Call card. */
function BookingCard() {
  const chip = { fontSize: 10, padding: "7px 12px", borderRadius: 999, border: "1px solid var(--pf-line)" } as const;
  return (
    <aside id="book" className="pf-card" aria-label="Book a discovery call" style={{ flex: "1 1 480px", minWidth: 0, maxWidth: 580, padding: 0, overflow: "hidden", borderColor: "var(--pf-accent-line)", boxShadow: "0 30px 80px -40px var(--pf-lift)", scrollMarginTop: 24 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px 14px", padding: "18px 22px", borderBottom: "1px solid var(--pf-line)", background: "var(--pf-raise)" }}>
        <img src="/images/headshot.jpg" alt={site.name} width={48} height={48} style={{ flex: "none", width: 48, height: 48, borderRadius: 999, objectFit: "cover", display: "block", background: "var(--pf-accent)", boxShadow: "0 0 0 2px var(--pf-surface), 0 0 0 3px var(--pf-accent-line)" }} />
        <span style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0, flex: "1 1 auto" }}>
          <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>{site.name}</span>
          <strong className="pf-serif" style={{ fontSize: 26, fontWeight: 400, lineHeight: 1 }}>Discovery Call</strong>
        </span>
        <span style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {["30 min", "Google Meet", "Free"].map((t) => <span key={t} className="pf-eb" style={chip}>{t}</span>)}
        </span>
      </div>
      <iframe src={site.bookingUrl} title={`Book a free discovery call with ${site.name}`} loading="lazy"
        style={{ display: "block", width: "100%", height: 860, border: 0, background: "#fff" }} />
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, padding: "12px 22px", borderTop: "1px solid var(--pf-line)" }}>
        <span className="pf-muted" style={{ fontSize: 12 }}>Takes a minute · No obligation · Google Meet link by email</span>
        <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="pf-eb" style={{ fontSize: 10, textDecoration: "none", color: "var(--pf-accent-text)" }}>Open in a new tab ↗</a>
      </div>
    </aside>
  );
}
