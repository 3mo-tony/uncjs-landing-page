import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  description: `The page you requested could not be found on ${siteConfig.name}.`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
        404
      </p>
      <h1 className="stencil mt-3 font-mono text-2xl font-bold text-ink sm:text-3xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-ink-dim">
        This route does not exist. Head back to the homepage to learn about{" "}
        {siteConfig.name}.
      </p>
      <a
        href="/"
        className="mt-8 border border-ink-faint/70 px-4 py-2 font-mono text-sm text-ink transition-colors hover:border-accent hover:text-accent"
      >
        Back to homepage
      </a>
    </main>
  );
}
