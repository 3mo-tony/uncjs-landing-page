const features = [
  {
    name: "Three frameworks",
    flag: "--framework nest",
    detail:
      "Express, Fastify, or NestJS, with the same services, models, and validation underneath. Express and Fastify also come in plain JavaScript.",
    items: ["express", "fastify", "nest"],
  },
  {
    name: "Auth included",
    flag: "--login password,otp --2fa totp",
    detail:
      "Log in with email, phone, or username, by password or one-time code. Add Google, Apple, and two-factor login with codes, apps, or biometrics.",
    items: ["jwt", "session", "otp", "google", "apple", "passkeys"],
  },
  {
    name: "Real data models",
    flag: "authorId:ref:authors",
    detail:
      "Relations, enums, unique values, lists, and exact decimals for money. Every list can be paged, sorted, filtered, and joined.",
    items: ["ref", "enum", "decimal", "string[]"],
  },
  {
    name: "Docs and tests, generated",
    flag: "npm test",
    detail:
      "Interactive API docs come from the same schemas that validate requests. Every module has tests that call your running API.",
    items: ["openapi 3.1", "/docs", "/health"],
  },
  {
    name: "Errors your users can read",
    flag: "--locales es,fr,ar",
    detail:
      "Every error has one clear format and a stable code. The API answers in the language the client asks for, validation errors included.",
    items: ["english", "español", "français", "العربية"],
  },
  {
    name: "Ready to run",
    flag: "docker compose up --build",
    detail:
      "Docker files with the database included, migrations for every module, CORS, security headers, and a health check.",
    items: ["docker", "migrations", "cors"],
  },
];

export default function Features() {
  return (
    <section id="features" className="border-b border-grid/80 bg-bg">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
          Specification
        </p>
        <h2 className="stencil mt-3 font-mono text-2xl font-bold text-ink sm:text-3xl">
          More than folders
        </h2>
        <p className="mt-4 max-w-2xl text-ink-dim">
          Pick what you need when you create the project. What you leave out
          stays out of your code, until you add it with one command.
        </p>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="reg-mark flex flex-col border border-ink-faint/60 bg-panel/60 p-4 sm:p-6"
            >
              <h3 className="stencil font-mono text-lg font-semibold text-ink">
                {feature.name}
              </h3>
              <code className="mt-4 inline-block w-fit border border-ink-faint/50 bg-bg px-2 py-1 font-mono text-[11px] text-accent">
                {feature.flag}
              </code>
              <p className="mt-4 text-sm leading-relaxed text-ink-dim">
                {feature.detail}
              </p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-5 font-mono text-[11px] text-ink-dim">
                {feature.items.map((item) => (
                  <li
                    key={item}
                    className="border border-ink-faint/40 px-2 py-1"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
