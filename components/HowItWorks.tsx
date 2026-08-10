const steps = [
  {
    n: "01",
    title: "init",
    cmd: "unc init events-api --language ts --orm mongoose",
    body: "Prompts for language, ORM, and tooling — or take the flags non-interactively. Runs npm install and leaves you with a full project: BaseService, ORM setup, path aliases, ESLint, Prettier.",
  },
  {
    n: "02",
    title: "generate module",
    cmd: "unc generate module events --fields name:string,startsAt:date",
    body: "One command produces the full vertical slice — model, service, controller, routes, contracts, Zod schemas, DTOs — and patches every barrel file and route index that needs to know about it.",
  },
  {
    n: "03",
    title: "develop",
    cmd: "npm run dev",
    body: "Hot reload via nodemon + tsx. Customize the generated service, add associations or auth middleware, and ship — the base CRUD behavior stays intact underneath.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-grid/80 bg-bg">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
          Sequence
        </p>
        <h2 className="stencil mt-3 font-mono text-2xl font-bold text-ink sm:text-3xl">
          How it works
        </h2>

        <div className="mt-8 grid gap-px overflow-hidden border border-ink-faint/60 bg-ink-faint/60 sm:mt-10 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.n} className="bg-bg p-4 sm:p-6">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-3xl font-bold text-accent">
                  {step.n}
                </span>
                <span className="stencil font-mono text-lg font-semibold text-ink">
                  {step.title}
                </span>
              </div>
              <code className="mt-4 block break-words border border-ink-faint/50 bg-panel px-3 py-2 font-mono text-[11px] leading-relaxed text-ink-dim">
                {step.cmd}
              </code>
              <p className="mt-4 text-sm leading-relaxed text-ink-dim">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
