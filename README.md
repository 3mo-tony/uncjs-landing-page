# unc.js — landing page

Next.js (App Router) + TypeScript + Tailwind landing page for [`@3mo.tony/unc.js`](https://www.npmjs.com/package/@3mo.tony/unc.js).

## Run locally

```bash
npm install
npm run dev
```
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
