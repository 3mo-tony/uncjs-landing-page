import type { Metadata } from "next";
import Code from "@/components/Code";
import { guides } from "@/lib/guides";
import { siteConfig } from "@/lib/site";

const title = "Docs: create a project, and add features later";
const description =
  "How to choose login, social login, two-factor login, languages, Docker, and more with unc init, and how to add them to an existing project with unc add.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/docs" },
  openGraph: {
    type: "article",
    url: "/docs",
    title,
    description,
    siteName: siteConfig.name,
    images: "/opengraph-image",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: "/opengraph-image",
  },
};

const fixed = [
  ["Framework", "--framework express, fastify, nest"],
  ["Language", "--language ts, js"],
  ["ORM", "--orm mongoose, prisma, sequelize"],
  ["Database", "--database postgres, mysql, sqlite"],
];

const optional = [
  ["Users and login", "--auth jwt, session, passport"],
  ["What users log in with", "--identifiers email,phone,username"],
  ["How they log in", "--login password,otp"],
  ["Social login", "--social google,apple"],
  ["Two-factor login", "--2fa otp,totp,passkey"],
  ["Languages for errors", "--locales es,fr,ar"],
  ["Docker", "--docker"],
  ["Code checks", "--eslint --prettier --husky"],
];

const fields = [
  ["string, text", "Up to 255 characters, or up to 10,000"],
  ["number, int, decimal", "With decimals, whole, or exact (for money)"],
  ["boolean, date", "true or false, date and time"],
  ["enum:draft/live", "One of the listed values"],
  ["ref:authors", "A record of another module. The name ends in Id"],
  ["string[], number[], int[], boolean[]", "Lists"],
  [":optional, :unique", "Added at the end, such as sku:string:unique"],
];

const sections = [
  { id: "start", label: "Create a project" },
  { id: "add", label: "Add features later" },
  { id: "options", label: "All options" },
  { id: "modules", label: "Modules and fields" },
  { id: "two-factor", label: "Using two-factor login" },
];

function Table({ caption, rows }: { caption: string; rows: string[][] }) {
  return (
    <table className="mt-4 w-full border-collapse text-left text-sm">
      <caption className="sr-only">{caption}</caption>
      <tbody>
        {rows.map(([name, value]) => (
          <tr key={name} className="border-b border-grid align-top">
            <th scope="row" className="w-2/5 py-3 pr-4 font-normal text-ink">
              {name}
            </th>
            <td className="break-words py-3 font-mono text-[12px] text-ink-dim">
              {value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const h2 = "mt-14 scroll-mt-6 font-mono text-xl font-semibold text-ink";
const h3 = "mt-8 font-mono text-base font-semibold text-ink";
const text = "mt-3 leading-relaxed text-ink-dim";
const link =
  "text-ink underline underline-offset-4 transition-colors hover:text-accent";

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-bg">
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <a
          href="/"
          className="font-mono text-xs text-ink-dim transition-colors hover:text-accent"
        >
          ← unc.js
        </a>
        <h1 className="stencil mt-8 font-mono text-3xl font-bold text-ink sm:text-4xl">
          Docs
        </h1>
        <p className="mt-6 leading-relaxed text-ink-dim">
          Choose what you need when you create the project, or add it later.
          Only the framework, language, ORM, and database are fixed at the
          start.
        </p>
        <nav aria-label="On this page" className="mt-6">
          <ul className="flex flex-wrap gap-2 font-mono text-xs">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="block border border-ink-faint/50 px-3 py-2 text-ink-dim transition-colors hover:border-accent hover:text-accent"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <h2 id="start" className={h2}>
          Create a project
        </h2>
        <p className={text}>
          You need Node.js 22.12 or newer. This asks about every feature:
        </p>
        <Code>npx @3mo.tony/unc.js init my-api</Code>
        <p className={text}>
          Or set them yourself. With --yes, anything you leave out uses the
          default:
        </p>
        <Code>
          {`npx @3mo.tony/unc.js init my-api --yes \\
  --framework nest --orm prisma --database postgres \\
  --auth jwt --identifiers email,phone --login password,otp \\
  --social google,apple --2fa totp,passkey --locales ar`}
        </Code>
        <p className={text}>Then start the database and the API:</p>
        <Code>
          {`cd my-api
docker compose up -d --wait db
npm run db:migrate   # Prisma and Sequelize
npm run dev          # API docs at http://localhost:3000/docs`}
        </Code>

        <h2 id="add" className={h2}>
          Add features later
        </h2>
        <p className={text}>
          Already created the project? Commit your work, then run this in the
          project folder and pick what is missing:
        </p>
        <Code>npx @3mo.tony/unc.js add</Code>
        <p className={text}>Or name it, with the same options as init:</p>
        <Code>
          {`unc add --auth jwt                          # login for a project without it
unc add --login otp --social google,apple   # more ways to log in
unc add --2fa totp,passkey                  # two-factor login
unc add --locales fr,ar --docker --eslint   # languages and tools
npm run db:migrate                          # after adding login options`}
        </Code>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink-dim">
          <li>
            Your code stays. Changes are merged into your files, and any file
            where you changed the same lines is listed for you to settle.
          </li>
          <li>
            Your data stays. A migration adds the new columns, and users keep
            their accounts and stay logged in.
          </li>
          <li>
            Packages and .env settings are added. The ones you have never
            change.
          </li>
          <li>It only adds. To remove a feature, delete its code.</li>
        </ul>

        <h2 id="options" className={h2}>
          All options
        </h2>
        <h3 className={h3}>Fixed at the start (init only)</h3>
        <Table caption="Options that cannot be changed later" rows={fixed} />
        <h3 className={h3}>At the start or later (init and add)</h3>
        <Table caption="Options for init and add" rows={optional} />
        <p className={text}>
          Usernames need email or phone next to them, because codes are sent
          there. Google and Apple need email. The kind of auth cannot be
          changed once it is chosen.
        </p>

        <h2 id="modules" className={h2}>
          Modules and fields
        </h2>
        <p className={text}>
          Each module comes with its model, migration, validation, routes, API
          docs, and tests. --protected makes every route require a login.
        </p>
        <Code>
          {`unc generate module authors --fields "name:string:unique"
unc generate module posts --fields "title:string,price:decimal,authorId:ref:authors" --protected
npm run db:migrate`}
        </Code>
        <Table caption="Field types" rows={fields} />

        <h2 id="two-factor" className={h2}>
          Using two-factor login
        </h2>
        <p className={text}>
          You choose the methods, and each user turns on their own under
          /api/v1/auth/2fa. The first one comes with 10 recovery codes. After
          that, a login returns a token in place of a session, and this
          finishes it:
        </p>
        <Code>
          {`curl -X POST http://localhost:3000/api/v1/auth/2fa/verify \\
  -H "Content-Type: application/json" \\
  -d '{"token":"<token>","method":"totp","code":"123456"}'`}
        </Code>
        <p className={text}>
          SMS codes are printed in the log until you connect a provider in
          src/auth/sms. Emails need SMTP_URL, Google needs GOOGLE_CLIENT_ID,
          and Apple needs APPLE_CLIENT_ID.
        </p>

        <div className="mt-14 border-t border-grid pt-6 text-ink-dim">
          <h2 className="font-mono text-sm text-ink-faint">Read more</h2>
          <ul className="mt-3 space-y-2">
            {guides.map(({ slug, title }) => (
              <li key={slug}>
                <a href={`/guides/${slug}`} className={link}>
                  {title}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`${siteConfig.githubUrl}#authentication`}
                target="_blank"
                rel="noreferrer"
                className={link}
              >
                Every login route ↗
              </a>
            </li>
            <li>
              <a
                href={siteConfig.docsUrl}
                target="_blank"
                rel="noreferrer"
                className={link}
              >
                Full command reference ↗
              </a>
            </li>
          </ul>
        </div>
      </article>
    </main>
  );
}
