const steps = [
  {
    n: "01",
    title: "init",
    cmd: "unc init events-api --framework fastify --orm prisma --auth jwt",
    body: "Answer a few prompts, or pass --yes and flags to skip them. Runs npm install and leaves you with a full project: BaseService, ORM setup, auth, error handling, Docker, ESLint, Prettier.",
  },
  {
    n: "02",
    title: "generate module",
    cmd: 'unc generate module events --fields "name:string,startsAt:date,hostId:ref:users" --protected',
    body: "One command produces the full vertical slice: model, migration, service, controller, routes, validation, API docs, and tests. It mounts the routes for you, and --protected makes them require a login.",
  },
  {
    n: "03",
    title: "add what you left out",
    cmd: "unc add --social google,apple --2fa totp,passkey",
    body: "Need login, Google, two-factor, Docker, or another language later? This merges it into your code and writes the migration. Your changes and your users stay.",
  },
  {
    n: "04",
    title: "develop",
    cmd: "npm run db:migrate && npm run dev",
    body: "Creates the tables and starts with hot reload, with API docs at /docs. Customize the generated service, add your business rules, and ship. The base CRUD behavior stays intact underneath.",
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

        <div className="mt-8 grid gap-px overflow-hidden border border-ink-faint/60 bg-ink-faint/60 sm:mt-10 md:grid-cols-2">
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
