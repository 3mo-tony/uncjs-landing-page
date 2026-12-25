import CopyCommand from "./CopyCommand";
import TitleBlock from "./TitleBlock";

export default function Footer() {
  return (
    <footer className="blueprint-field">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="stencil font-mono text-2xl font-bold text-ink sm:text-3xl">
              Stop copying folder structure.
            </h2>
            <p className="mt-3 max-w-md text-ink-dim">
              Install once, scaffold every project after in seconds.
            </p>
            <div className="mt-6 max-w-md">
              <CopyCommand command="npx @3mo.tony/unc.js init my-api" />
            </div>
          </div>
          <TitleBlock className="w-full max-w-sm" />
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-grid pt-6 font-mono text-[11px] text-ink-faint sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:text-xs">
          <span>unc.js · MIT License</span>
          <div className="flex flex-wrap gap-5">
            <a
              href="https://www.npmjs.com/package/@3mo.tony/unc.js"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-accent"
            >
              npm ↗
            </a>
            <a
              href="https://github.com/3mo-tony/uncjs"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-accent"
            >
              github ↗
            </a>
            <a href="/docs" className="transition-colors hover:text-accent">
              docs
            </a>
            <a
              href="https://github.com/3mo-tony/uncjs/blob/main/COMMANDS.md"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-accent"
            >
              command reference ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
