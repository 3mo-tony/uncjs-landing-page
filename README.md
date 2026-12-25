# unc.js landing page

Source for [uncjs.vercel.app](https://uncjs.vercel.app), the website of **unc.js**: a CLI that scaffolds Express, Fastify, and NestJS APIs with Mongoose, Prisma, or Sequelize, adds auth, and generates full CRUD modules in one command.

> Looking for the CLI itself? See [`@3mo.tony/unc.js` on npm](https://www.npmjs.com/package/@3mo.tony/unc.js), the [source code](https://github.com/3mo-tony/uncjs), or the [command reference](https://github.com/3mo-tony/uncjs/blob/main/COMMANDS.md).

## Try unc.js

```bash
npx @3mo.tony/unc.js init my-api
```

## Tech stack

- [Next.js 14](https://nextjs.org) (App Router)
- TypeScript
- Tailwind CSS

## Run the site locally

```bash
git clone https://github.com/3mo-tony/uncjs-landing-page.git
cd uncjs-landing-page
npm install
npm run dev
```

Then open http://localhost:3000.

| Script | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |

## Configuration

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | No | Public URL used for the canonical link, sitemap, and social tags. On Vercel it defaults to the project's production domain. |

Search engine indexing is enabled only for Vercel production deployments (`VERCEL_ENV=production`). Everywhere else, the site is served as `noindex`.

## Project structure

```
app/          layout and metadata, homepage, sitemap, robots, social image
components/   page sections and shared UI
lib/          site config and route list
public/       static files
```

Site name, description, and links are in `lib/site.ts`.

## Contributing

Issues and pull requests for the website are welcome here. For bugs or feature requests in the CLI, use the [unc.js repository](https://github.com/3mo-tony/uncjs/issues).
