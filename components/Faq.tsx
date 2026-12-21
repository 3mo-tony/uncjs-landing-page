const faqs = [
  {
    q: "What is unc.js?",
    a: "unc.js (also written uncjs) is an open-source command-line tool for Node.js. It scaffolds Express backends in JavaScript or TypeScript and generates CRUD modules for Mongoose, Prisma, or Sequelize.",
  },
  {
    q: "How do I install unc.js from npm?",
    a: "The npm package is @3mo.tony/unc.js. Run npm install -g @3mo.tony/unc.js to get the unc command, or npx @3mo.tony/unc.js init my-api to try it without installing.",
  },
  {
    q: "How is unc.js different from the NestJS CLI?",
    a: "The workflow is similar: init a project, then generate modules. The output is not: unc.js generates a plain, layered Express app rather than a NestJS one.",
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
