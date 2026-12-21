# unc.js — landing page

Next.js (App Router) + TypeScript + Tailwind landing page for [`@3mo.tony/unc.js`](https://www.npmjs.com/package/@3mo.tony/unc.js).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

The fastest path is [Vercel](https://vercel.com/new) — connect the repo (or run `vercel` from this folder) and it builds automatically. Any Node host that supports Next.js works too (`npm run build && npm start`).

## About the indexing issue

This site is what will actually get indexed by Google — `npmjs.com` package pages rank slowly on their own, especially for scoped, low-traffic packages. Once this is deployed:

1. **Point a real domain at it** (or use the Vercel-provided one). On Vercel the canonical URL follows the production domain automatically; elsewhere set `NEXT_PUBLIC_SITE_URL`.
2. **Submit the URL in [Google Search Console](https://search.google.com/search-console)** and request indexing — this is the single biggest lever for getting picked up quickly instead of waiting for an organic crawl.
3. **Link to it** from the GitHub repo (repo description/website field), your npm README, and anywhere else you post — inbound links are what tell Google the page matters.
4. The `metadata` object in `app/layout.tsx` already sets title, description, keywords, Open Graph, and Twitter card tags, and there's an `alternates.canonical` pointing at the site — all of this feeds directly into how Google indexes and displays the page.

## Structure

```
app/
  layout.tsx      fonts (next/font/google), metadata/SEO
  page.tsx        assembles all sections
  globals.css     blueprint grid background, base styles
components/
  Nav.tsx
  Hero.tsx              headline + animated terminal demo
  TerminalDemo.tsx       client component, typed CLI walkthrough
  CopyCommand.tsx         copy-to-clipboard install command
  TitleBlock.tsx          signature "blueprint title block" element
  WhySection.tsx           before/after boilerplate comparison
  HowItWorks.tsx            init → generate → dev sequence
  OrmSupport.tsx             Mongoose / Prisma / Sequelize cards
  FileTree.tsx                generated project structure
  Faq.tsx
  Footer.tsx
```

## Design notes

The visual concept is architectural blueprint drafting — since unc.js *scaffolds* backends, the page leans on that literally: a navy grid-paper background, stenciled monospace headlines (JetBrains Mono), a real drafting title block repurposed to show package metadata (`DWG`, `REV`, `SCALE`, `DRAWN BY`, `LIC`), and section "as-is / proposed" panels styled like drawing revisions. The one numbered sequence on the page (`init → generate → dev`) is a real, literal workflow, not decorative numbering.
