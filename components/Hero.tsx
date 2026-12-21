import TerminalDemo from "./TerminalDemo";
import CopyCommand from "./CopyCommand";
import TitleBlock from "./TitleBlock";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden blueprint-field">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-10 sm:gap-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-28 lg:pt-24">
        <div>
          <h1 className="font-mono">
            <span className="mb-4 block text-[10px] uppercase tracking-[0.2em] text-accent sm:mb-5 sm:text-xs">
              unc.js — CLI for Node backends
            </span>{" "}
            <span className="stencil block text-[2rem] font-bold leading-[1.08] text-ink min-[400px]:text-[2.25rem] sm:text-5xl lg:text-6xl">
              Forge production-ready
              <br />
              backends <span className="text-accent">in seconds.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-dim sm:text-lg">
            unc.js scaffolds Express apps in JS or TS, wires up Mongoose,
            Prisma, or Sequelize, and generates full CRUD modules — model,
            service, controller, routes, schemas, DTOs — in one command.
            Layered architecture, your stack, no folder plumbing.
          </p>

          <div className="mt-8 max-w-md space-y-3">
            <CopyCommand command="npm install -g @3mo.tony/unc.js" />
            <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-ink-faint">
              <a
                href="https://www.npmjs.com/package/@3mo.tony/unc.js"
                target="_blank"
                rel="noreferrer"
                className="border-b border-transparent text-ink-dim transition-colors hover:border-accent hover:text-accent"
              >
                view on npm ↗
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://github.com/3mo-tony/uncjs"
                target="_blank"
                rel="noreferrer"
                className="border-b border-transparent text-ink-dim transition-colors hover:border-accent hover:text-accent"
              >
                source on github ↗
              </a>
            </div>
          </div>

          <TitleBlock className="mt-12 hidden max-w-md lg:block" />
        </div>

        <div>
          <TerminalDemo />
          <TitleBlock className="mt-6 lg:hidden" />
        </div>
      </div>
    </section>
  );
}
