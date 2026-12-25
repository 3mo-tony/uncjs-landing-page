const tree = [
  { path: "src/adapters/", note: "external service adapters" },
  { path: "src/auth/", note: "login, guards, tokens" },
  { path: "src/combined-services/", note: "cross-model orchestration" },
  { path: "src/config/", note: "environment + app config" },
  { path: "src/constants/", note: "endpoints, tables, messages" },
  { path: "src/contracts/", note: "interfaces + DTO contracts" },
  { path: "src/controllers/", note: "request handlers" },
  { path: "src/loaders/", note: "server + database startup" },
  { path: "src/locales/", note: "error messages by language" },
  { path: "src/middlewares/", note: "validation + error handling" },
  { path: "src/migrations/", note: "table changes (sequelize)" },
  { path: "src/models/", note: "database models" },
  { path: "src/routes/", note: "api route definitions" },
  { path: "src/schemas/", note: "zod validation schemas" },
  { path: "src/services/", note: "business logic layer" },
  { path: "src/swagger/", note: "api docs" },
  { path: "src/types/", note: "enums + dto types" },
  { path: "tests/", note: "http tests + factories" },
];

export default function FileTree() {
  return (
    <section className="border-b border-grid/80 bg-bg">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
              Floor plan
            </p>
            <h2 className="stencil mt-3 font-mono text-2xl font-bold text-ink sm:text-3xl">
              What init actually builds
            </h2>
            <p className="mt-4 leading-relaxed text-ink-dim">
              A layered structure, not a single flat folder of routes. Every
              concern — validation, business logic, transport, background
              work — gets its own room, so a generated module lands in the
              right place automatically.
            </p>
            <p className="mt-4 leading-relaxed text-ink-dim">
              TypeScript projects get strict mode and path aliases (
              <code className="text-ink">@services</code>,{" "}
              <code className="text-ink">@controllers</code>,{" "}
              <code className="text-ink">@schema</code>…) out of the box,
              plus an ESLint flat config and Prettier.
            </p>
          </div>

          <div className="reg-mark border border-ink-faint/60 bg-panel/60 p-4 sm:p-6">
            <ul className="space-y-2 font-mono text-[11.5px] leading-relaxed sm:text-[12.5px]">
              {tree.map((row) => (
                <li
                  key={row.path}
                  className="flex flex-col gap-0.5 border-b border-ink-faint/20 pb-2 last:border-b-0 last:pb-0 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4"
                >
                  <span className="break-all text-ink">{row.path}</span>
                  <span className="shrink-0 text-ink-faint">{row.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
