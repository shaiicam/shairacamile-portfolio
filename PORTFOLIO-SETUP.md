# Camile portfolio v2 — drop-in files

Copy everything in this zip into the root of your repo (the folder that has `src/` and `package.json`),
and replace files when asked. Then in GitHub Desktop: review the changes, commit, and push.

## What's new or replaced
- src/styles/portfolio.css — Midnight Tech Editorial colors (dark default + light), fonts, animations
- src/lib/portfolio-data.ts — ALL copy, services, projects and project documentation (edit text here)
- src/components/site/*.tsx — nav, hero (flip card + lead-flow animation), featured work, services/about,
  how it works, contact/footer, projects page with filters + documentation panel, scroll reveal
- src/routes/index.tsx — Home
- src/routes/projects.tsx — new /projects page
- public/images/zaps/*.png — the four Zapier screenshots

Not touched: src/styles.css and src/routes/__root.tsx (the new styles load from the components themselves).

## Before you go live
1. Add your photo as `public/images/portrait.jpg` (tall/portrait crop works best).
2. In `src/lib/portfolio-data.ts`, fill in `email`, `bookingUrl` (your calendar link) and the social links.
3. Replace the "[X] hrs/wk" / "[ADD]" result placeholders by adding `stats` to a project, e.g.
   `stats: [{ value: "15 hrs/wk", label: "Time saved" }, { value: "200+", label: "Emails handled" }]`
4. Run `bun run dev` and check Home, /projects, the card flip, the documentation panel and light mode.

If the build complains that another file imports something from portfolio-data that no longer exists
(the old template exported `experience` and `stats`), delete that old component or tell Claude the error.
