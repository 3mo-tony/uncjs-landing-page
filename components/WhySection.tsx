const before = [
  "Copy the folder structure from your last project",
  "Rewrite path aliases in tsconfig, by hand",
  "Re-wire the ORM loader and connection handling",
  "Build a base service class from memory, again",
  "Write model → service → controller → routes ×N",
  "Set up ESLint, Prettier, Husky separately",
];

const after = [
  { cmd: "unc init my-api", result: "Full scaffold + BaseService + ORM setup" },
  {
    cmd: "unc generate module events",
    result: "Model, service, controller, routes, schemas, DTOs",
  },
];

export default function WhySection() {
  return (
    <section className="border-b border-grid/80 bg-bg">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="mb-8 max-w-2xl sm:mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
            Why use it
          </p>
          <h2 className="stencil mt-3 font-mono text-2xl font-bold text-ink sm:text-3xl">
            Every backend starts the same way.
          </h2>
          <p className="mt-4 leading-relaxed text-ink-dim">
            Folder structure, path aliases, linting, a database loader, a
            service base class, then CRUD files for every entity you add.
            unc.js automates that part so you can go straight to business
            logic.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="reg-mark border border-ink-faint/60 bg-panel/60 p-4 sm:p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">
              As-is / without unc.js
            </p>
            <ul className="mt-4 space-y-3">
              {before.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink-dim"
                >
                  <span className="mt-1 h-1 w-1 shrink-0 bg-ink-faint" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="reg-mark border border-accent/50 bg-panel/60 p-4 sm:p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
              Proposed / with unc.js
            </p>
            <ul className="mt-4 space-y-4">
              {after.map((item) => (
                <li key={item.cmd}>
                  <code className="block font-mono text-sm text-ink">
                    <span className="text-accent">$</span> {item.cmd}
                  </code>
                  <p className="mt-1 text-sm text-ink-dim">{item.result}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
