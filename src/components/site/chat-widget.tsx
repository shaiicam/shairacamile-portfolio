import { useEffect, useRef, useState, type FormEvent } from "react";
import { services, site } from "@/lib/portfolio-data";
import { chatChips, chatPlaceholder, chatStart, chatStep } from "@/lib/chat-brain";

/**
 * Guided chat assistant: asks about the visitor's business, need and tools, answers with the matching
 * service, answers questions and objections, then offers a call. "Book it for me" collects name, email, day and time;
 * "I'll book it myself" opens the booking calendar. Logic lives in lib/chat-brain.ts.
 */
type ChatState = { stage: string; name?: string; email?: string; day?: string; time?: string; biz?: string; svc?: number; tools?: string };
type Msg = { from: "bot" | "me"; text: string; svc?: number; link?: string; linkHref?: string; booked?: boolean; st?: ChatState };

const start = chatStart() as { st: ChatState; out: Omit<Msg, "from">[] };

function bookingLink(st: ChatState) {
  const [first, ...rest] = (st.name || "").split(" ");
  const q = new URLSearchParams();
  if (first) q.set("first_name", first);
  if (rest.length) q.set("last_name", rest.join(" "));
  if (st.email) q.set("email", st.email);
  const qs = q.toString();
  return qs ? `${site.bookingUrl}?${qs}` : site.bookingUrl;
}

async function sendBooking(st: ChatState) {
  if (!site.chatBookingEndpoint) return false;
  try {
    const res = await fetch(site.chatBookingEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: st.name, email: st.email, day: st.day, time: st.time, timezone: "Asia/Manila",
        business: st.biz, need: st.svc !== undefined ? services[st.svc].title : undefined, tools: st.tools,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>(start.out.map((m) => ({ from: "bot", ...m })));
  const [st, setSt] = useState<ChatState>(start.st);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const say = (text: string) => {
    const r = chatStep(st, text) as { st: ChatState; out: Omit<Msg, "from">[] };
    setMsgs((m) => [...m, { from: "me", text }]);
    setSt(r.st);
    setInput("");
    if (!r.out.length) return;
    setTyping(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(async () => {
      let out: Msg[] = r.out.map((m) => ({ from: "bot", ...m, st: r.st }));
      if (out.some((m) => m.booked)) {
        const ok = await sendBooking(r.st);
        if (!ok) {
          // No booking endpoint yet (or it failed): hand over the calendar with their details filled in.
          out = [{
            from: "bot",
            text: `Almost done, ${(r.st.name || "").split(" ")[0]}! Tap below to lock in ${r.st.day} at ${r.st.time} on my calendar. Your details are already filled in.`,
            link: "Confirm my time ↗",
            linkHref: bookingLink(r.st),
          }];
        }
      }
      setTyping(false);
      setMsgs((m) => [...m, ...out]);
    }, 700);
  };

  const send = (e: FormEvent) => {
    e.preventDefault();
    const v = input.trim();
    if (v) say(v);
  };

  const chips: string[] = typing ? [] : chatChips(st, new Date());
  const toggle = () => {
    setOpen((o) => !o);
    setSeen(true);
  };

  return (
    <div style={{ position: "fixed", right: 24, bottom: 24, zIndex: 70, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 14, pointerEvents: "none" }}>
      {open && (
        <div className="pf-card pf-docin" role="dialog" aria-label="Chat with Camile" style={{ pointerEvents: "auto", width: "min(380px, calc(100vw - 32px))", height: "min(600px, calc(100vh - 130px))", display: "flex", flexDirection: "column", overflow: "hidden", borderColor: "var(--pf-accent-line)", boxShadow: "0 30px 80px -30px rgba(0,0,0,.6), 0 0 0 1px var(--pf-accent-line)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderBottom: "1px solid var(--pf-line)", background: "var(--pf-raise)" }}>
            <span style={{ position: "relative", flex: "none" }}>
              <img src="/images/headshot.jpg" alt="" width={40} height={40} style={{ display: "block", width: 40, height: 40, borderRadius: 999, objectFit: "cover" }} />
              <span className="pf-live" style={{ position: "absolute", right: 0, bottom: 0, width: 10, height: 10, borderRadius: 999, background: "#3DDC97", border: "2px solid var(--pf-raise)" }} />
            </span>
            <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
              <strong style={{ fontSize: 15, fontWeight: 600 }}>Camile</strong>
              <span className="pf-muted" style={{ fontSize: 12 }}>AI automation specialist</span>
            </span>
            <button type="button" onClick={toggle} aria-label="Close chat" style={{ flex: "none", width: 36, height: 36, borderRadius: 999, border: "1px solid var(--pf-line)", background: "transparent", color: "var(--pf-ink)", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>

          {/* column-reverse keeps the newest message pinned to the bottom */}
          <div aria-live="polite" style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column-reverse", gap: 10, padding: 16 }}>
            {typing && (
              <div aria-label="Typing" style={{ alignSelf: "flex-start", padding: "12px 14px", borderRadius: "16px 16px 16px 4px", background: "var(--pf-raise)", border: "1px solid var(--pf-line)", display: "inline-flex", gap: 4 }}>
                <span className="pf-chatdot" /><span className="pf-chatdot" /><span className="pf-chatdot" />
              </div>
            )}
            {[...msgs].reverse().map((m, ri) => {
              const me = m.from === "me";
              const sv = m.svc !== undefined ? services[m.svc] : null;
              const bs = m.st || { stage: "" };
              return (
                <div key={msgs.length - ri} className="pf-chatmsg" style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: me ? "flex-end" : "flex-start" }}>
                  <div style={{ maxWidth: "88%", padding: "10px 14px", borderRadius: me ? "16px 16px 4px 16px" : "16px 16px 16px 4px", background: me ? "var(--pf-accent)" : "var(--pf-raise)", color: me ? "var(--pf-on-accent)" : "var(--pf-ink)", border: `1px solid ${me ? "transparent" : "var(--pf-line)"}`, fontSize: 14, lineHeight: 1.55 }}>
                    {sv ? m.text.replace("SERVICE", /^(AI|CRM)\b/.test(sv.title) ? sv.title : sv.title.charAt(0).toLowerCase() + sv.title.slice(1)) : m.text}
                  </div>
                  {sv && (
                    <div style={{ width: "88%", boxSizing: "border-box", border: "1px solid var(--pf-accent-line)", borderRadius: 14, padding: 14, display: "flex", flexDirection: "column", gap: 8, background: "var(--pf-raise)" }}>
                      <span className="pf-eb" style={{ fontSize: 10, color: "var(--pf-accent-text)" }}>{sv.num} · {sv.category}</span>
                      <strong style={{ fontSize: 16, fontWeight: 600 }}>{sv.title}</strong>
                      <span className="pf-muted" style={{ fontSize: 13, lineHeight: 1.5 }}>{sv.hook}</span>
                      <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }}>
                        {sv.includes.slice(0, 3).map((x) => <li key={x}>{x}</li>)}
                      </ul>
                      <span className="pf-muted" style={{ fontSize: 12 }}>Works with: {sv.works.join(", ")}</span>
                      <a href="/#services" onClick={() => setOpen(false)} style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", minHeight: 36, padding: "0 14px", borderRadius: 999, border: "1px solid var(--pf-line)", color: "var(--pf-ink)", fontSize: 12.5, textDecoration: "none" }}>See full details</a>
                    </div>
                  )}
                  {m.link && (
                    <a href={m.linkHref || site.bookingUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", minHeight: 40, padding: "0 16px", borderRadius: 999, background: "var(--pf-accent)", color: "var(--pf-on-accent)", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>{m.link}</a>
                  )}
                  {m.booked && (
                    <div style={{ width: "88%", boxSizing: "border-box", border: "1px solid var(--pf-accent-line)", borderRadius: 14, padding: 14, display: "flex", flexDirection: "column", gap: 6, background: "var(--pf-cyan-soft)" }}>
                      <span className="pf-eb" style={{ fontSize: 10, color: "var(--pf-accent-text)" }}>Booked · Discovery call · 30 min</span>
                      <strong style={{ fontSize: 15, fontWeight: 600 }}>{bs.day} · {bs.time} (PH time)</strong>
                      <span className="pf-muted" style={{ fontSize: 13, lineHeight: 1.5 }}>Google Meet link and calendar invite on their way to {bs.email}. Need a different time? Just reply here.</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ borderTop: "1px solid var(--pf-line)", padding: "12px 14px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
            {chips.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, maxHeight: 118, overflowY: "auto" }}>
                {chips.map((c) => (
                  <button key={c} type="button" onClick={() => say(c)} style={{ flex: "none", minHeight: 34, padding: "6px 12px", borderRadius: 999, border: "1px solid var(--pf-accent-line)", background: "transparent", color: "var(--pf-accent-text)", fontFamily: "inherit", fontSize: 12.5, cursor: "pointer", textAlign: "left" }}>
                    {c}
                  </button>
                ))}
              </div>
            )}
            <form onSubmit={send} style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <label htmlFor="pf-chat-input" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Your reply</label>
              <input id="pf-chat-input" type={st.stage === "email" || st.stage === "cx_email" ? "email" : "text"} value={input} onChange={(e) => setInput(e.target.value)} placeholder={chatPlaceholder(st)} autoComplete={st.stage === "email" || st.stage === "cx_email" ? "email" : st.stage === "name" ? "name" : "off"} style={{ flex: 1, minWidth: 0, minHeight: 44, padding: "0 14px", borderRadius: 999, border: "1px solid var(--pf-line)", background: "var(--pf-bg)", color: "var(--pf-ink)", fontFamily: "inherit", fontSize: 14 }} />
              <button type="submit" aria-label="Send" style={{ flex: "none", width: 44, height: 44, borderRadius: 999, border: 0, background: "var(--pf-accent)", color: "var(--pf-on-accent)", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
              </button>
            </form>
          </div>
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: 12, pointerEvents: "auto" }}>
        {!open && !seen && (
          <button type="button" onClick={toggle} className="pf-card" style={{ padding: "10px 16px", borderRadius: 999, borderColor: "var(--pf-accent-line)", color: "var(--pf-ink)", fontFamily: "inherit", fontSize: 13.5, cursor: "pointer", boxShadow: "0 14px 40px -18px rgba(0,0,0,.6)" }}>
            Not sure what you need? <span style={{ color: "var(--pf-accent-text)" }}>Ask me</span>
          </button>
        )}
        <button type="button" onClick={toggle} className="pf-cta" aria-label={open ? "Close chat" : "Open chat"} aria-expanded={open} style={{ width: 60, height: 60, borderRadius: 999, border: 0, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6 6 18" : "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"} />
          </svg>
        </button>
      </div>
    </div>
  );
}
