import CopyCommand from "./CopyCommand";
import { guides } from "@/lib/guides";

const PROMPT =
  "Create a REST API with npx @3mo.tony/unc.js. Pass --yes, use Express, Prisma, and JWT auth, then generate modules for products and orders. Read AGENTS.md in the new project before changing code.";

export default function AiAgents() {
  return (
    <section id="ai" className="border-b border-grid/80 bg-bg">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
          Automation
        </p>
        <h2 className="stencil mt-3 font-mono text-2xl font-bold text-ink sm:text-3xl">
          Let your AI agent run it
        </h2>
        <p className="mt-4 max-w-2xl text-ink-dim">
          One command replaces dozens of files your agent would otherwise write,
          so it can spend its time on your business logic.
        </p>

        <div className="mt-8 grid gap-6 sm:mt-10 lg:grid-cols-2">
          <div className="min-w-0">
            <h3 className="mb-3 font-mono text-base font-semibold text-ink">
              Install the skill
            </h3>
            <CopyCommand command="npx skills add 3mo-tony/uncjs" />
            <p className="mt-3 text-sm leading-relaxed text-ink-dim">
              Works with Claude Code, Cursor, Codex, Copilot, and others. Your
              agent then knows when and how to use unc.js.
            </p>
          </div>
          <div className="min-w-0">
            <h3 className="mb-3 font-mono text-base font-semibold text-ink">
              Or paste a prompt
            </h3>
            <p className="border border-ink-faint/50 bg-panel px-4 py-3 text-sm leading-relaxed text-ink">
              {PROMPT}
            </p>
          </div>
        </div>

        <h3 className="mt-12 font-mono text-base font-semibold text-ink">
          Step-by-step guides
        </h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {guides.map(({ slug, title }) => (
            <li key={slug}>
              <a
                href={`/guides/${slug}`}
                className="block h-full border border-ink-faint/60 bg-panel/60 p-4 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
              >
                {title} →
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
