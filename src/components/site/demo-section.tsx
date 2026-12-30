import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/lib/portfolio-data";
import { Reveal } from "./reveal";

/**
 * Two sample automations visitors can run: an after-hours lead follow-up, then an AI voice agent.
 * When the first finishes, it waits 5 seconds and flips to the voice demo on its own.
 */
type Mode = "sms" | "voice";
type Demo = {
  tab: string; eyebrow: string; h2a: string; h2b: string; para: string;
  cardLabel: string; cardTime: string; initials: string; name: string; sub: string; quote: string;
  logTitle: string; waiting: string; chatLeft: string; chatRight: string; emptyText: string; done: string; note: string;
  stats: { v: string; l: string }[];
  logs: { ms: number; t: string; ev: string; v: string }[];
  stages: { k: string; d: string; need: number }[];
  bubbles: { at: number; bot: boolean; text: string }[];
};

const DEMOS: Record<Mode, Demo> = {
  sms: {
    tab: "Lead follow-up", eyebrow: "Live demo · 1 of 2 · Lead follow-up", h2a: "Watch a lead get handled,", h2b: "start to finish.",
    para: "A new inquiry lands at 9:41 PM, after your team has gone home. Press run and watch a simplified version of a system I build take it from first message to booked call.",
    cardLabel: "New inquiry · Website form", cardTime: "9:41 PM", initials: "MS", name: "Maria Santos", sub: "Glow Skin Clinic · sample lead",
    quote: '"Hi! Do you have any openings this week for a facial?"', logTitle: "Automation log", waiting: "$ waiting for a new lead",
    chatLeft: "SMS · Maria Santos", chatRight: "AI assistant", emptyText: "Replies will show up here.", done: "Done in 5.6s · no one at the desk", note: "",
    stats: [{ v: "2.6s", l: "First reply" }, { v: "0", l: "Clicks from your team" }, { v: "24/7", l: "Always on" }],
    logs: [
      { ms: 400, t: "00:00.4", ev: "webhook.received", v: "website form · Maria Santos" },
      { ms: 1200, t: "00:01.2", ev: "crm.contact.created", v: "tags: new-lead, skincare · score 82" },
      { ms: 2100, t: "00:02.1", ev: "ai.reply.drafted", v: "friendly tone · 2 open slots offered" },
      { ms: 2600, t: "00:02.6", ev: "sms.sent", v: "to Maria · after-hours reply" },
      { ms: 4300, t: "00:04.3", ev: "sms.received", v: '"Thursday 2pm works!"' },
      { ms: 5100, t: "00:05.1", ev: "calendar.booked", v: "Thu 2:00 PM · facial consult" },
      { ms: 5600, t: "00:05.6", ev: "slack.notified", v: "#front-desk · new booking: Maria" },
    ],
    stages: [
      { k: "Captured", d: "Website form sent to a webhook", need: 1 },
      { k: "Logged in the CRM", d: "Contact created and tagged", need: 2 },
      { k: "AI reply sent", d: "A personal SMS in seconds", need: 4 },
      { k: "Call booked", d: "Thursday 2:00 PM on the calendar", need: 6 },
      { k: "Team notified", d: "Slack ping to the front desk", need: 7 },
    ],
    bubbles: [
      { at: 4, bot: true, text: "Hi Maria! Thanks for reaching out to Glow Skin Clinic. We have openings Thursday at 2:00 PM or Friday at 10:30 AM. Want me to save one for you?" },
      { at: 5, bot: false, text: "Thursday 2pm works!" },
      { at: 6, bot: true, text: "You're booked for Thursday at 2:00 PM. A calendar invite is on its way. See you then!" },
    ],
  },
  voice: {
    tab: "Voice agent", eyebrow: "Live demo · 2 of 2 · Voice agent", h2a: "Now watch it", h2b: "answer the phone.",
    para: "It's 7:12 PM and the front desk is closed. A new caller rings the clinic, and an AI voice agent picks up on the first ring, books him in and logs everything.",
    cardLabel: "Incoming call · Clinic line", cardTime: "7:12 PM", initials: "JC", name: "James Carter", sub: "New caller · sample call",
    quote: '"Calling to book a facial, ideally Saturday morning."', logTitle: "Call log", waiting: "$ waiting for a call",
    chatLeft: "Live transcript · Phone call", chatRight: "Voice agent", emptyText: "The call transcript will show up here.", done: "Booked in 6.2s · zero hold time", note: "Turn your sound on. This demo uses your browser's built-in voice; a real build uses a natural AI voice.",
    stats: [{ v: "1 ring", l: "Answered in" }, { v: "0 min", l: "On hold" }, { v: "24/7", l: "Always on" }],
    logs: [
      { ms: 500, t: "00:00.5", ev: "call.answered", v: 'first ring · voice agent "Ava"' },
      { ms: 1700, t: "00:01.7", ev: "intent.detected", v: "new booking · facial · Saturday AM" },
      { ms: 2800, t: "00:02.8", ev: "tool.check_availability", v: "Sat 9:30 AM and 11:00 AM open" },
      { ms: 4100, t: "00:04.1", ev: "tool.book_appointment", v: "Sat 9:30 AM · facial" },
      { ms: 4900, t: "00:04.9", ev: "crm.contact.created", v: "James Carter · tag: voice-booked" },
      { ms: 5600, t: "00:05.6", ev: "sms.confirmation.sent", v: "details + reminder scheduled" },
      { ms: 6200, t: "00:06.2", ev: "call.summary.sent", v: "Slack #front-desk · 48s call" },
    ],
    stages: [
      { k: "Answered on the first ring", d: "No hold music, no voicemail", need: 1 },
      { k: "Understood the request", d: "New booking, Saturday morning", need: 2 },
      { k: "Checked the calendar", d: "Live availability, two options", need: 3 },
      { k: "Appointment booked", d: "Saturday 9:30 AM, confirmed by text", need: 4 },
      { k: "CRM updated, team briefed", d: "Contact saved, call summary in Slack", need: 7 },
    ],
    bubbles: [
      { at: 1, bot: true, text: "Hi, thanks for calling Glow Skin Clinic, this is Ava. How can I help?" },
      { at: 2, bot: false, text: "Hi! I'd like to book a facial, Saturday morning if possible." },
      { at: 3, bot: true, text: "Let me check. I have 9:30 or 11:00 AM this Saturday. Which works better?" },
      { at: 4, bot: false, text: "9:30 is perfect." },
      { at: 6, bot: true, text: "You're all set for Saturday at 9:30 AM, James. I just texted you the details. See you then!" },
    ],
  },
};

const logText: CSSProperties = { fontSize: 11, lineHeight: 1.55, letterSpacing: ".04em", textTransform: "none" };
const NEXT_DELAY_MS = 5000;

const F_VOICE = /samantha|zira|aria|jenny|karen|victoria|female|susan|serena|moira|tessa|google us english/i;
const M_VOICE = /daniel|david|guy|alex|fred|male|mark|george|ryan|google uk english male/i;

export function DemoSection() {
  const [mode, setMode] = useState<Mode>("sms");
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [upNext, setUpNext] = useState(false);
  const [sound, setSound] = useState(true);
  const soundRef = useRef(true);
  const timers = useRef<number[]>([]);
  const runId = useRef(0);
  const ac = useRef<AudioContext | null>(null);

  const stop = () => {
    runId.current += 1;
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.cancel();
  };
  useEffect(() => stop, []);

  const audio = () => {
    try {
      if (!ac.current) ac.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      if (ac.current.state === "suspended") void ac.current.resume();
      return ac.current;
    } catch {
      return null;
    }
  };
  const tone = (freqs: number[], start: number, dur: number, vol: number) => {
    const ctx = audio();
    if (!ctx) return;
    const g = ctx.createGain();
    g.connect(ctx.destination);
    const t0 = ctx.currentTime + start;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.02);
    g.gain.setValueAtTime(vol, t0 + dur - 0.05);
    g.gain.linearRampToValueAtTime(0, t0 + dur);
    freqs.forEach((f) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(f, t0);
      o.connect(g);
      o.start(t0);
      o.stop(t0 + dur);
    });
  };
  const wait = (ms: number, id: number) => new Promise<boolean>((res) => { timers.current.push(window.setTimeout(() => res(id === runId.current), ms)); });
  const ring = (id: number) => {
    if (!soundRef.current) return wait(300, id);
    tone([440, 480], 0, 0.9, 0.08);
    tone([440, 480], 1.3, 0.9, 0.08);
    return wait(2500, id);
  };
  const pop = () => {
    if (!soundRef.current) return;
    tone([880], 0, 0.09, 0.07);
    tone([1320], 0.07, 0.11, 0.05);
  };
  const speak = (text: string, bot: boolean, id: number) =>
    new Promise<boolean>((res) => {
      const synth = window.speechSynthesis;
      if (!soundRef.current || !synth || id !== runId.current) return res(id === runId.current);
      let finished = false;
      const end = () => { if (!finished) { finished = true; res(id === runId.current); } };
      const u = new SpeechSynthesisUtterance(text);
      const voices = synth.getVoices().filter((v) => /^en/i.test(v.lang));
      const v = voices.find((x) => (bot ? F_VOICE : M_VOICE).test(x.name)) || voices[bot ? 0 : 1] || voices[0];
      if (v) u.voice = v;
      u.pitch = bot ? 1.1 : 0.85;
      u.rate = bot ? 1.03 : 0.98;
      u.onend = end;
      u.onerror = end;
      timers.current.push(window.setTimeout(end, text.length * 95 + 2000));
      synth.speak(u);
    });

  // Plays one scene. With sound on, each spoken line finishes before the next step.
  const run = async (m: Mode) => {
    stop();
    const id = runId.current;
    const D = DEMOS[m];
    audio();
    setMode(m);
    setStep(0);
    setRunning(true);
    setUpNext(false);
    if (m === "voice" && !(await ring(id))) return;
    for (let i = 0; i < D.logs.length; i++) {
      const gap = i === 0 ? D.logs[0].ms : D.logs[i].ms - D.logs[i - 1].ms;
      if (!(await wait(Math.max(250, gap), id))) return;
      setStep(i + 1);
      const b = D.bubbles.find((x) => x.at === i + 1);
      if (b) {
        if (m === "voice") { if (!(await speak(b.text, b.bot, id))) return; }
        else pop();
      }
    }
    setRunning(false);
    if (m === "sms") {
      // Wait 5 seconds, then flip to the voice agent demo and play it.
      setUpNext(true);
      if (await wait(NEXT_DELAY_MS, id)) void run("voice");
    }
  };

  const pick = (m: Mode) => {
    stop();
    setMode(m);
    setStep(0);
    setRunning(false);
    setUpNext(false);
  };

  const toggleSound = () => {
    const next = !sound;
    if (!next && window.speechSynthesis) window.speechSynthesis.cancel();
    soundRef.current = next;
    setSound(next);
  };

  const D = DEMOS[mode];
  const done = step >= D.logs.length;
  const activeIdx = running ? D.stages.findIndex((g) => step < g.need) : -1;
  const status = running ? "Running…" : upNext ? "Up next: voice agent in 5s" : done ? D.done : "Ready";
  const label = running ? "Running…" : done ? "Replay ↺" : "Run the demo ▶";
  const bubbles = D.bubbles.filter((b) => step >= b.at);

  return (
    <Reveal as="section" id="demo" className="pf-card" style={{ padding: 40, display: "flex", flexDirection: "column", gap: 24, position: "relative", overflow: "hidden", isolation: "isolate", scrollMarginTop: 24 }}>
      <div className="pf-aura" aria-hidden="true" />
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div role="group" aria-label="Choose a demo" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {(["sms", "voice"] as Mode[]).map((k) => {
            const on = k === mode;
            return (
              <button key={k} type="button" onClick={() => pick(k)} aria-pressed={on} style={{ minHeight: 38, padding: "0 16px", borderRadius: 999, border: `1px solid ${on ? "var(--pf-accent)" : "var(--pf-line)"}`, background: on ? "var(--pf-accent)" : "transparent", color: on ? "var(--pf-on-accent)" : "var(--pf-ink)", fontFamily: "inherit", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
                {DEMOS[k].tab}
              </button>
            );
          })}
        </div>
        <button type="button" onClick={toggleSound} aria-pressed={sound} style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 38, padding: "0 14px", borderRadius: 999, border: "1px solid var(--pf-line)", background: "transparent", color: "var(--pf-ink)", fontFamily: "inherit", fontSize: 13, cursor: "pointer" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={sound ? "M11 5 6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" : "M11 5 6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6"} />
          </svg>
          {sound ? "Sound on" : "Sound off"}
        </button>
      </div>

      {/* key={mode} remounts the scene, so the flip animation plays on every switch */}
      <div key={mode} className="pf-face" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: "62ch" }}>
            <div className="pf-eb" style={{ display: "flex", alignItems: "center", gap: 12, color: "var(--pf-cyan)" }}>
              <span className="pf-live" style={{ width: 7, height: 7, borderRadius: 999, background: "var(--pf-accent)" }} />
              {D.eyebrow}
            </div>
            <h2 className="pf-serif" style={{ margin: 0, fontSize: "clamp(34px, 3.6vw, 46px)", lineHeight: 1.05 }}>
              {D.h2a} <em className="pf-em">{D.h2b}</em>
            </h2>
            <p className="pf-muted" style={{ margin: 0, fontSize: 16, lineHeight: 1.7 }}>{D.para}</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span className="pf-mono" aria-live="polite" style={{ fontSize: 10, color: running || done ? "var(--pf-accent-text)" : "var(--pf-muted)" }}>{status}</span>
            <button type="button" onClick={() => { if (!running) void run(mode); }} className="pf-btn pf-cta" style={{ border: 0, cursor: running ? "default" : "pointer", fontFamily: "inherit" }}>{label}</button>
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "stretch" }}>
          <div style={{ flex: "1 1 320px", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ border: "1px solid var(--pf-line)", borderRadius: 16, padding: "18px 20px", background: "var(--pf-raise)", display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>{D.cardLabel}</span>
                <span className="pf-mono pf-muted" style={{ fontSize: 10 }}>{D.cardTime}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span className="pf-serif" style={{ flex: "none", width: 40, height: 40, borderRadius: 999, border: "1px solid var(--pf-accent-line)", color: "var(--pf-accent-text)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 17 }}>{D.initials}</span>
                <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
                  <strong style={{ fontSize: 15, fontWeight: 600 }}>{D.name}</strong>
                  <span className="pf-muted" style={{ fontSize: 13 }}>{D.sub}</span>
                </span>
                {running && mode === "voice" && (
                  <span className="pf-wave" aria-hidden="true"><span /><span /><span /><span /><span /></span>
                )}
              </div>
              <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6 }}>{D.quote}</p>
            </div>

            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 }}>
              {D.stages.map((g, i) => {
                const ok = step >= g.need;
                const act = i === activeIdx;
                const lit = ok || act;
                return (
                  <li key={g.k} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 14px", borderRadius: 14, border: `1px solid ${lit ? "var(--pf-accent-line)" : "var(--pf-line)"}`, background: ok ? "var(--pf-cyan-soft)" : "transparent", transition: "border-color .35s, background .35s" }}>
                    <span className={act ? "pf-live" : undefined} style={{ flex: "none", width: 32, height: 32, borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, border: `1px solid ${lit ? "var(--pf-accent-line)" : "var(--pf-line)"}`, background: ok ? "var(--pf-accent)" : "transparent", color: ok ? "var(--pf-on-accent)" : act ? "var(--pf-accent-text)" : "var(--pf-muted)", transition: "background .35s, color .35s" }}>
                      {ok ? "✓" : i + 1}
                    </span>
                    <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
                      <strong style={{ fontSize: 14.5, fontWeight: 600, color: lit ? "var(--pf-ink)" : "var(--pf-muted)" }}>{g.k}</strong>
                      <span className="pf-muted" style={{ fontSize: 13 }}>{g.d}</span>
                    </span>
                    <span className="pf-mono" style={{ flex: "none", fontSize: 10, color: lit ? "var(--pf-accent-text)" : "var(--pf-muted)" }}>
                      {ok ? `${D.logs[g.need - 1].t.slice(3)}s` : act ? "running" : "·"}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          <div style={{ flex: "1.3 1 420px", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="pf-force-dark pf-bp" style={{ border: "1px solid var(--pf-accent-line)", borderRadius: 16, padding: "16px 18px", minHeight: 250, display: "flex", flexDirection: "column", gap: 8, color: "var(--pf-ink)" }}>
              <div className="pf-mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--pf-cyan)", paddingBottom: 10, borderBottom: "1px dashed var(--pf-accent-line)" }}>
                <span>{D.logTitle}</span>
                <span>{step ? D.logs[step - 1].t : "00:00.0"}</span>
              </div>
              {step === 0 && (
                <div className="pf-mono pf-muted" style={logText}>
                  {D.waiting}<span className="pf-blink">_</span>
                </div>
              )}
              {D.logs.slice(0, step).map((l) => (
                <div key={l.ev} className="pf-logline pf-mono" style={{ ...logText, display: "flex", flexWrap: "wrap", gap: "2px 12px" }}>
                  <span className="pf-muted">[{l.t}]</span>
                  <span style={{ color: "var(--pf-cyan)" }}>{l.ev}</span>
                  <span>{l.v}</span>
                </div>
              ))}
            </div>

            <div style={{ flex: 1, border: "1px solid var(--pf-line)", borderRadius: 16, padding: "16px 18px", display: "flex", flexDirection: "column", gap: 10, minHeight: 210 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>{D.chatLeft}</span>
                <span className="pf-eb" style={{ fontSize: 10, color: "var(--pf-accent-text)" }}>{D.chatRight}</span>
              </div>
              {bubbles.length === 0 && <span className="pf-muted" style={{ margin: "auto", fontSize: 13 }}>{D.emptyText}</span>}
              {bubbles.map((b) => (
                <div key={b.text} className="pf-logline" style={{ alignSelf: b.bot ? "flex-end" : "flex-start", maxWidth: "86%", padding: "10px 14px", borderRadius: b.bot ? "16px 16px 4px 16px" : "16px 16px 16px 4px", background: b.bot ? "var(--pf-accent)" : "var(--pf-raise)", color: b.bot ? "var(--pf-on-accent)" : "var(--pf-ink)", border: `1px solid ${b.bot ? "transparent" : "var(--pf-line)"}`, fontSize: 14, lineHeight: 1.5 }}>
                  {b.text}
                </div>
              ))}
            </div>
            {D.note && <span className="pf-muted" style={{ fontSize: 12 }}>{D.note}</span>}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20, paddingTop: 22, borderTop: "1px solid var(--pf-line)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 32 }}>
            {D.stats.map((x) => (
              <span key={x.l} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span className="pf-serif" style={{ fontSize: 32, lineHeight: 1, color: "var(--pf-accent-text)" }}>{x.v}</span>
                <span className="pf-eb pf-muted" style={{ fontSize: 10 }}>{x.l}</span>
              </span>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
            <a href={site.bookAnchor} className="pf-btn pf-cta">Build this for me ↗</a>
            <span className="pf-muted" style={{ fontSize: 12 }}>Sample data. Real builds use your tools and your words.</span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
