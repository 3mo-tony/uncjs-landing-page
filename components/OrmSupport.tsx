const orms = [
  {
    name: "Sequelize",
    tag: "PostgreSQL, MySQL, SQLite",
    flag: "--orm sequelize",
    detail:
      "Models, relations, and a migration for every module. npm run db:migrate applies them, and db:undo reverts the last one.",
  },
  {
    name: "Mongoose",
    tag: "MongoDB · default",
    flag: "--orm mongoose",
    detail:
      "Schemas with soft delete, population of related records, and references that are checked when you save.",
  },
  {
    name: "Prisma",
    tag: "PostgreSQL, MySQL, SQLite",
    flag: "--orm prisma",
    detail:
      "Prisma 7 with a type-safe client. Each module is added to schema.prisma, its migration is written, and the client is refreshed.",
  },
];

export default function OrmSupport() {
  return (
    <section id="orm-support" className="border-b border-grid/80 bg-bg">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
          Your stack
        </p>
        <h2 className="stencil mt-3 font-mono text-2xl font-bold text-ink sm:text-3xl">
          Pick your ORM. unc.js adapts.
        </h2>
        <p className="mt-4 max-w-2xl text-ink-dim">
          You choose once, at <code className="text-ink">init</code>, and it is
          recorded in <code className="text-ink">.uncjs.json</code>. Every
          later <code className="text-ink">generate</code> command reads it
          and picks the matching templates automatically.
        </p>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-3">
          {orms.map((orm) => (
            <div
              key={orm.name}
              className="reg-mark flex flex-col border border-ink-faint/60 bg-panel/60 p-4 sm:p-6"
            >
              <h3 className="stencil font-mono text-lg font-semibold text-ink">
                {orm.name}
              </h3>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-faint">
                {orm.tag}
              </p>
              <code className="mt-4 inline-block w-fit border border-ink-faint/50 bg-bg px-2 py-1 font-mono text-[11px] text-accent">
                {orm.flag}
              </code>
              <p className="mt-4 text-sm leading-relaxed text-ink-dim">
                {orm.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
