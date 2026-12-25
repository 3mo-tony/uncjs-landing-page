const faqs = [
  {
    q: "What is unc.js?",
    a: "unc.js (also written uncjs) is an open-source command-line tool for Node.js. It scaffolds Express, Fastify, and NestJS APIs in TypeScript or JavaScript, and generates CRUD modules for Mongoose, Prisma, or Sequelize.",
  },
  {
    q: "How do I install unc.js from npm?",
    a: "The npm package is @3mo.tony/unc.js. Run npm install -g @3mo.tony/unc.js to get the unc command, or npx @3mo.tony/unc.js init my-api to try it without installing.",
  },
  {
    q: "How is unc.js different from the NestJS CLI?",
    a: "The NestJS CLI creates NestJS files for you to fill in. unc.js generates working CRUD modules with a database, validation, tests, and optional auth, and does it for Express and Fastify too.",
  },
  {
    q: "Does unc.js include authentication?",
    a: "Yes. Choose JWT, sessions, or Passport at init. Users log in with email, phone, or username, by password or one-time code, or with Google or Apple. Two-factor login works with codes, authenticator apps, and biometrics. Password reset, roles, and rate limiting are included.",
  },
  {
    q: "Can I add login or two-factor login after creating the project?",
    a: "Yes. Run unc add in the project and pick what is missing: login, Google and Apple, two-factor login, languages, Docker, ESLint, Prettier, or Husky. It merges into your code and writes the database migration. Only the framework, language, ORM, and database are fixed at the start.",
  },
  {
    q: "Can AI coding agents use unc.js?",
    a: "Yes. Pass --yes and it never asks a question. Every project includes an AGENTS.md that explains the structure and how to add modules.",
  },
  {
    q: "Which databases does unc.js support?",
    a: "MongoDB with Mongoose, and PostgreSQL, MySQL, or SQLite with Prisma or Sequelize.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="border-b border-grid/80 bg-bg">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
          Notes
        </p>
        <h2 className="stencil mt-3 font-mono text-2xl font-bold text-ink sm:text-3xl">
          unc.js FAQ
        </h2>
        <div className="mt-8 grid gap-8 sm:mt-10 md:grid-cols-3">
          {faqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="font-mono text-base font-semibold text-ink">
                {faq.q}
              </h3>
              <p className="mt-3 break-words text-sm leading-relaxed text-ink-dim">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
