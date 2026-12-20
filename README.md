# Shehbaz Asif — Developer portfolio

Frontend developer portfolio built with **Nuxt 4** and **Tailwind CSS 4**, statically generated for Netlify.

## What's inside

- **Hero:** pixel headline (Silkscreen) with animated pixel piles that light up near the pointer.
- **Themes:** black + orange (dark) and white + orange (light), with a toggle. Follows the system setting on first visit.
- **Live session:** a code editor that types out who I am, then a terminal that "runs" it.
- **Command menu:** press `⌘K`, `Ctrl+K` or `/` to jump to a section, copy my email or open a live site.
- **Projects:** each live site runs in a browser window that scrolls through a full-page screenshot.
- **Stack:** laid out as `stack.json`, plus how I write code.
- **Experience:** shown as a `git log` timeline.
- **Contact:** a terminal-style form handled by Netlify Forms.
- Every animation has a reduced-motion fallback.

## Edit content

Everything lives in `app/data/site.ts`:

- profile
- projects
- stack
- principles
- experience

Project screenshots are in `public/shots/`:

- Size: 1440px wide WebP.
- Take them with Playwright (`fullPage: true`).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static build in .output/public (dist)
```

## Deploy (Netlify)

1. Connect this repo in Netlify.
2. The build settings come from `netlify.toml`: command `npm run generate`, publish folder `dist`.
3. Enable form detection so the contact form works.
