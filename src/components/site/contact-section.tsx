import { useEffect, useState } from "react";
import { site } from "@/lib/portfolio-data";
import { Reveal } from "./reveal";

export function ContactSection() {
  // The slot a visitor tapped in the preview, shown above the real calendar so they can pick the same one.
  const [pick, setPick] = useState<number | null>(null);
  return (
    <>
      <Reveal as="section" id="contact" style={{ marginTop: 40, paddingTop: 56, borderTop: "1px solid var(--pf-line)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px 56px", scrollMarginTop: 24 }}>
        <div style={{ flex: "999 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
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
        <BookingPreview pick={pick} onPick={setPick} />
      </Reveal>
      <Reveal as="section" id="book" className="pf-card" style={{ padding: 0, overflow: "hidden", scrollMarginTop: 24 }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "20px 28px", borderBottom: "1px solid var(--pf-line)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span className="pf-eb pf-kicker">Free discovery call · 30 min</span>
            <span className="pf-muted" style={{ fontSize: 14 }}>Pick a time that works for you. You'll get a Google Meet link by email.</span>
          </div>
          <a href={site.bookingUrl} target="_blank" rel="noreferrer" className="pf-eb" style={{ fontSize: 10, textDecoration: "none", color: "var(--pf-accent-text)" }}>Open in a new tab ↗</a>
        </div>
        {pick !== null && (
          <div role="status" className="pf-docin" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px 14px", padding: "14px 28px", borderBottom: "1px solid var(--pf-accent-line)", background: "var(--pf-cyan-soft)" }}>
            <span className="pf-eb" style={{ fontSize: 10, color: "var(--pf-accent-text)" }}>Your pick</span>
            <strong style={{ fontSize: 15, fontWeight: 600 }}>{fmtPick(pick)}</strong>
            <span className="pf-muted" style={{ fontSize: 13 }}>Tap the same day and time in the calendar below to confirm.</span>
          </div>
        )}
        <iframe src={site.bookingUrl} title="Book a free discovery call with Camile" loading="lazy"
          style={{ display: "block", width: "100%", height: 720, border: 0, background: "#fff" }} />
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
          <a key={s.label} href={s.href} style={{ textDecoration: "none" }}>{s.label}</a>
        ))}
      </span>
      <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>© {new Date().getFullYear()} {site.name} · {site.location}</span>
    </footer>
  );
}

// Booking preview: the next 5 weekdays on the Manila calendar; slots are Manila times shown in the visitor's own time zone.
const BP_TIMES: [number, number][] = [[9, 0], [9, 30], [10, 0], [10, 30], [13, 0], [14, 30]];
type BpDay = { slots: Date[] };
function bpDays(now: Date): BpDay[] {
  const out: BpDay[] = [];
  let d = new Date(now.getTime() + 8 * 3600e3);
  d.setUTCHours(0, 0, 0, 0);
  while (out.length < 5) {
    d = new Date(d.getTime() + 86400e3);
    const wd = d.getUTCDay();
    if (wd > 0 && wd < 6) {
      const y = d.getUTCFullYear(), m = d.getUTCMonth(), day = d.getUTCDate();
      out.push({ slots: BP_TIMES.map(([h, mi]) => new Date(Date.UTC(y, m, day, h - 8, mi))) });
    }
  }
  return out;
}
const fmtPick = (ms: number) => new Date(ms).toLocaleString(undefined, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
const FALLBACK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const FALLBACK_SLOTS = ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "1:00 PM", "2:30 PM"];

/** A preview of the booking calendar. Tap a day, then a time: it scrolls to the real calendar with the pick shown. */
function BookingPreview({ pick, onPick }: { pick: number | null; onPick: (ms: number) => void }) {
  // Dates depend on the visitor's clock and time zone, so they are worked out after the page loads.
  const [days, setDays] = useState<BpDay[] | null>(null);
  const [di, setDi] = useState(0);
  const [tz, setTz] = useState("");
  useEffect(() => {
    setDays(bpDays(new Date()));
    try { setTz(Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, " ")); } catch { /* keep generic label */ }
  }, []);
  const chip = { fontSize: 10, padding: "7px 12px", borderRadius: 999, border: "1px solid var(--pf-line)" } as const;
  return (
    <aside className="pf-card pf-hov" aria-label="Booking preview" style={{ flex: "1 1 380px", minWidth: 0, maxWidth: 460, overflow: "hidden", borderColor: "var(--pf-accent-line)", boxShadow: "0 30px 80px -40px var(--pf-lift)" }}>
      <div className="pf-aura" aria-hidden="true" />
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "20px 22px", borderBottom: "1px solid var(--pf-line)", background: "var(--pf-raise)" }}>
        <img src="/images/headshot.jpg" alt={site.name} width={48} height={48} style={{ flex: "none", width: 48, height: 48, borderRadius: 999, objectFit: "cover", display: "block", background: "var(--pf-accent)", boxShadow: "0 0 0 2px var(--pf-surface), 0 0 0 3px var(--pf-accent-line)" }} />
        <span style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
          <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>Shaira Camile Espiritu</span>
          <strong className="pf-serif" style={{ fontSize: 26, fontWeight: 400, lineHeight: 1 }}>Discovery Call</strong>
        </span>
      </div>
      <div style={{ padding: 22, display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {["30 min", "Google Meet", "Free"].map((t) => <span key={t} className="pf-eb" style={chip}>{t}</span>)}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>Pick a day</span>
          <div style={{ display: "flex", gap: 8 }}>
            {(days ?? FALLBACK_DAYS.map(() => null)).map((d, i) => {
              const on = i === di;
              const first = d?.slots[0];
              return (
                <button key={i} type="button" onClick={() => setDi(i)} aria-pressed={on} className="pf-si" style={{ ["--i" as string]: i, flex: 1, minWidth: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "8px 0", borderRadius: 12, fontFamily: "inherit", cursor: "pointer", border: `1px solid ${on ? "var(--pf-accent)" : "var(--pf-line)"}`, background: on ? "var(--pf-accent)" : "transparent", color: on ? "var(--pf-on-accent)" : "var(--pf-ink)", transition: "background .2s, border-color .2s" }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{first ? first.toLocaleDateString(undefined, { weekday: "short" }) : FALLBACK_DAYS[i]}</span>
                  {first && <span style={{ fontSize: 11, opacity: 0.8 }}>{first.toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>}
                </button>
              );
            })}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>Available times</span>
          <div className="pf-grp" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 }}>
            {(days ? days[di].slots : FALLBACK_SLOTS.map(() => null)).map((t, i) => {
              const on = !!t && pick === t.getTime();
              return (
                <a key={i} href="#book" onClick={() => t && onPick(t.getTime())} aria-pressed={on} className="pf-hov pf-si" style={{ ["--i" as string]: i + 3, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 44, borderRadius: 12, border: "1px solid var(--pf-accent-line)", background: on ? "var(--pf-accent)" : "transparent", color: on ? "var(--pf-on-accent)" : "var(--pf-accent-text)", textDecoration: "none", fontSize: 14, fontWeight: 600 }}>
                  {t ? t.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }) : FALLBACK_SLOTS[i]}
                </a>
              );
            })}
          </div>
          <span className="pf-muted" style={{ fontSize: 12 }}>Times shown in your time zone{tz ? ` (${tz})` : ""}.</span>
        </div>
        <a href="#book" className="pf-btn pf-cta" style={{ width: "100%", boxSizing: "border-box" }}>See all times ↓</a>
        <span className="pf-muted" style={{ fontSize: 12, textAlign: "center" }}>Takes a minute · No obligation</span>
      </div>
    </aside>
  );
}
