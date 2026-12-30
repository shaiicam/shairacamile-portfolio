// @ts-nocheck
// Shared with the design canvas. Plain JS kept as-is so both stay identical.
// Hover constellation: drifting dots that light up and link together around the cursor, with a soft glow.
// startConstellation(canvas, { page: true }) -> stop(). With page, the canvas covers the window and follows the
// cursor anywhere on the page; otherwise it fills its parent and reads pointer events from the parent.
// Colour follows the canvas's CSS `color`, so it matches the theme.
export function startConstellation(canvas, opts) {
  const page = !!(opts && opts.page);
  const host = page ? window : canvas.parentElement, ctx = canvas.getContext('2d');
  if (!host || !ctx) return () => {};
  const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, dpr = 1, pts = [], raf = 0, visible = true, rgb = '83,214,232', colorAt = 0;
  const mouse = { x: -9999, y: -9999, on: false, k: 0 };
  const RADIUS = page ? 120 : 190, LINK = page ? 90 : 120, IDLE = page ? .1 : .22;

  function readColor() {
    const m = getComputedStyle(canvas).color.match(/\d+(\.\d+)?/g);
    if (m && m.length >= 3) rgb = m[0] + ',' + m[1] + ',' + m[2];
  }
  function resize() {
    const r = page ? { width: window.innerWidth, height: window.innerHeight } : host.getBoundingClientRect();
    w = Math.max(1, r.width); h = Math.max(1, r.height);
    dpr = w * h > 2e6 ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(page ? 170 : 90, Math.max(24, Math.round((w * h) / (page ? 6500 : 9000))));
    while (pts.length < n) pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: 1 + Math.random() * 1.2 });
    pts.length = n;
    readColor();
    if (still) draw(0);
  }
  function draw(dt) {
    ctx.clearRect(0, 0, w, h);
    mouse.k += ((mouse.on ? 1 : 0) - mouse.k) * Math.min(1, dt * 6);
    const k = mouse.k;
    if (k > .01) {
      const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, RADIUS * (page ? 1.1 : 1.4));
      g.addColorStop(0, 'rgba(' + rgb + ',' + ((page ? .1 : .16) * k) + ')');
      g.addColorStop(1, 'rgba(' + rgb + ',0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
    const near = [];
    for (const p of pts) {
      if (!still) {
        p.x += p.vx * dt * 60; p.y += p.vy * dt * 60;
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
      }
      const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      const f = k * Math.max(0, 1 - d / RADIUS);
      if (f > 0 && !still) { p.x += (mouse.x - p.x) * .004 * f; p.y += (mouse.y - p.y) * .004 * f; }
      p.f = f;
      if (f > 0) near.push(p);
      ctx.beginPath(); ctx.arc(p.x, p.y, (page ? p.r * .8 : p.r) + f * (page ? 1 : 1.4), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + rgb + ',' + (IDLE + f * .75) + ')'; ctx.fill();
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < near.length; i++) {
      const a = near[i];
      for (let j = i + 1; j < near.length; j++) {
        const b = near[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) {
          ctx.strokeStyle = 'rgba(' + rgb + ',' + ((1 - d / LINK) * Math.min(a.f, b.f) * .9) + ')';
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      if (a.f > .35) {
        ctx.strokeStyle = 'rgba(' + rgb + ',' + (a.f * .35) + ')';
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
  }
  let last = 0;
  function loop(t) {
    raf = 0;
    if (!visible || document.hidden) return;
    const dt = last ? Math.min(.05, (t - last) / 1000) : .016; last = t;
    if (t - colorAt > 1000) { readColor(); colorAt = t; }
    draw(dt);
    raf = requestAnimationFrame(loop);
  }
  function kick() { if (!still && !raf && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(loop); } }
  function move(e) {
    const r = page ? { left: 0, top: 0 } : host.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true; kick();
    if (still) { mouse.k = 1; draw(0); }
  }
  function leave() { mouse.on = false; if (still) { mouse.k = 0; draw(0); } }

  let ro = null, io = null;
  if (page) window.addEventListener('resize', resize);
  else {
    ro = new ResizeObserver(resize); ro.observe(host);
    io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; kick(); }); io.observe(host);
  }
  host.addEventListener('pointermove', move);
  (page ? document.documentElement : host).addEventListener('pointerleave', leave);
  document.addEventListener('visibilitychange', kick);
  resize(); kick();
  return () => {
    cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (io) io.disconnect();
    if (page) window.removeEventListener('resize', resize);
    host.removeEventListener('pointermove', move);
    (page ? document.documentElement : host).removeEventListener('pointerleave', leave);
    document.removeEventListener('visibilitychange', kick);
  };
}
