const DEFAULT_DESCRIPTION =
  "unc.js is a CLI that scaffolds Express backends (JS or TS) wired to Mongoose, Prisma, or Sequelize, and generates full CRUD modules in one command. Like Nest's nest, but light.";

const DEFAULT_TITLE = "Express backend & CRUD generator CLI for Node.js";

/** Production site URL. NEXT_PUBLIC_SITE_URL overrides; otherwise Vercel's stable production domain (VERCEL_URL is per-deployment and login-protected). */
export function getSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL;

  if (configured) {
    const withProtocol = configured.startsWith("http")
      ? configured
      : `https://${configured}`;
    return withProtocol.replace(/\/$/, "");
  }

  return "http://localhost:3000";
}

export function isProductionDeployment(): boolean {
  return process.env.VERCEL_ENV === "production";
}

export const siteConfig = {
  name: "unc.js",
  title: DEFAULT_TITLE,
  fullTitle: `unc.js — ${DEFAULT_TITLE}`,
  description: DEFAULT_DESCRIPTION,
  author: "3mo-tony",
  githubUrl: "https://github.com/3mo-tony/uncjs",
  npmUrl: "https://www.npmjs.com/package/@3mo.tony/unc.js",
  docsUrl: "https://github.com/3mo-tony/uncjs/blob/main/COMMANDS.md",
} as const;
