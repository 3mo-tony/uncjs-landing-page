import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Code from "@/components/Code";
import { guides } from "@/lib/guides";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

async function findGuide({ params }: Props) {
  const { slug } = await params;
  return guides.find((guide) => guide.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, title, description } = await findGuide(props);
  const url = `/guides/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      siteName: siteConfig.name,
      images: "/opengraph-image",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: "/opengraph-image",
    },
  };
}

export default async function GuidePage(props: Props) {
  const guide = await findGuide(props);
  const steps = [
    {
      title: "Create the project",
      text: "You need Node.js 22.12 or newer. This also installs the dependencies.",
      code: guide.init,
    },
    ...guide.steps,
  ];

  return (
    <main className="min-h-screen bg-bg">
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <a
          href="/"
          className="font-mono text-xs text-ink-dim transition-colors hover:text-accent"
        >
          ← unc.js
        </a>
        <h1 className="stencil mt-8 font-mono text-3xl font-bold text-ink sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-6 leading-relaxed text-ink-dim">{guide.intro}</p>

        <ol className="mt-10 space-y-10">
          {steps.map((step, index) => (
            <li key={step.title}>
              <h2 className="font-mono text-xl font-semibold text-ink">
                <span className="text-accent">{index + 1}.</span> {step.title}
              </h2>
              <p className="mt-3 leading-relaxed text-ink-dim">{step.text}</p>
              {step.code && <Code>{step.code}</Code>}
            </li>
          ))}
        </ol>

        <h2 className="mt-12 font-mono text-xl font-semibold text-ink">
          Good to know
        </h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink-dim">
          {guide.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>

        <nav
          aria-label="More guides"
          className="mt-12 border-t border-grid pt-6"
        >
          <h2 className="font-mono text-sm text-ink-faint">More guides</h2>
          <ul className="mt-3 space-y-2">
            {guides
              .filter(({ slug }) => slug !== guide.slug)
              .map(({ slug, title }) => (
                <li key={slug}>
                  <a
                    href={`/guides/${slug}`}
                    className="text-ink-dim underline underline-offset-4 transition-colors hover:text-accent"
                  >
                    {title}
                  </a>
                </li>
              ))}
          </ul>
        </nav>
      </article>
    </main>
  );
}
