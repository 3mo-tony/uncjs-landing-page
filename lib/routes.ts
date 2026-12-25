import { guides } from "./guides";

export type SiteRoute = {
  path: string;
  lastModified?: Date | string;
  changeFrequency?:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: number;
};

/** Static marketing routes. Extend when adding pages. */
export function getStaticRoutes(): SiteRoute[] {
  return [
    {
      path: "/",
      changeFrequency: "weekly",
      priority: 1,
      lastModified: new Date(),
    },
    { path: "/docs", priority: 0.9 },
    ...guides.map(({ slug }) => ({
      path: `/guides/${slug}`,
      priority: 0.8,
    })),
  ];
}

/**
 * Future dynamic routes (blog, docs, etc.) — fetch from CMS/DB and merge here.
 * Example:
 *   const posts = await db.post.findMany({ select: { slug: true, updatedAt: true } });
 *   return posts.map((p) => ({ path: `/blog/${p.slug}`, lastModified: p.updatedAt, priority: 0.7 }));
 */
export async function getDynamicRoutes(): Promise<SiteRoute[]> {
  return [];
}

export async function getAllRoutes(): Promise<SiteRoute[]> {
  const [staticRoutes, dynamicRoutes] = await Promise.all([
    Promise.resolve(getStaticRoutes()),
    getDynamicRoutes(),
  ]);

  return [...staticRoutes, ...dynamicRoutes];
}
