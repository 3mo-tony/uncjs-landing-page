import type { Metadata } from "next";
import Code from "@/components/Code";
import CommandBuilder from "@/components/CommandBuilder";
import { guides } from "@/lib/guides";
import { siteConfig } from "@/lib/site";

const title = "Docs: every command and option";
const description =
  "Every unc.js command and option: create an Express, Fastify, or NestJS API, add login and two-factor login later, and generate CRUD modules.";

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

const ways = [
  ["No install", "npm create uncjs@latest", "npx create-uncjs add"],
  ["Installed: npm i -g @3mo.tony/unc.js", "unc init my-api", "unc add"],
  [
    "Main package, no install",
    "npx @3mo.tony/unc.js init my-api",
    "npx @3mo.tony/unc.js add",
  ],
];

const commands = [
  ["unc init [name]", "Create a project. Without a name, in this folder"],
  ["unc add", "Add login options, languages, Docker, or tools"],
  ["unc generate module <name>", "A complete CRUD module. Short: unc g module"],
  ["unc generate locale <es|fr|ar>", "Translate the error messages"],
  ["unc generate base-service", "Restore or update the shared base service"],
  ["unc <command> --help", "Every option of a command"],
];

const fixed = [
  ["--framework, -w", "express, fastify, nest", "express"],
  ["--language, -l", "ts, js (not with nest)", "ts"],
  ["--orm, -o", "mongoose, prisma, sequelize", "mongoose"],
  [
    "--database, -d",
    "postgres, mysql, sqlite. Mongoose always uses MongoDB",
    "postgres",
  ],
];

const optional = [
  ["--auth, -a", "none, jwt, session, passport (not with fastify)", "none"],
  ["--identifiers", "email, phone, username", "email"],
  ["--login", "password, otp", "password"],
  ["--social", "google, apple", "none"],
  ["--2fa", "otp, totp (authenticator app), passkey (biometrics)", "none"],
  ["--locales", "es, fr, ar, next to English", "none"],
  ["--docker", "Dockerfile and docker-compose.yml", "on"],
  ["--eslint", "ESLint", "on"],
  ["--prettier", "Prettier", "on"],
  ["--husky", "Checks before every commit", "off"],
];

const running = [
  ["--yes, -y", "init: ask nothing, and use the defaults for the rest"],
  ["--no-docker, --no-eslint, --no-prettier", "init: leave a tool out"],
  [
    "--force, -f",
    "init: use a folder that has files, and overwrite the same names",
  ],
  ["--force, -f", "add: run with uncommitted changes"],
  ["--fields, -f", "generate module: the fields, in quotes"],
  ["--protected, -p", "generate module: every route needs a login"],
];

const auths = [
  ["jwt", "Mobile apps, single-page apps, and other services"],
  ["session", "Websites on the same domain as the API. Uses a cookie"],
  ["passport", "Like jwt, when you want to add Passport strategies later"],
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

const env = [
  ["DATABASE_URL", "Your database"],
  ["NODE_ENV=production", "Cookies only over HTTPS, and API docs off"],
  ["CORS_ORIGINS", "The websites that may call the API"],
  ["SMTP_URL, MAIL_FROM", "Sending codes by email"],
  ["GOOGLE_CLIENT_ID, APPLE_CLIENT_ID", "Social login"],
  ["APP_URL", "Your frontend. Biometrics only work on its domain"],
  ["TRUST_PROXY", "How many proxies are in front of the API"],
];

const problems = [
  [
    "npm did not pass on --...",
    "Put -- before the options: npm create uncjs@latest my-api -- --orm prisma",
  ],
  ["Commit your changes first", "Commit, so that you can review what add does"],
  ["Missing .uncjs.json", "Go into the project folder first"],
  ["Directory is not empty", "Choose another name, or use --force"],
  ["... refers to the module ...", "Generate the module it points to first"],
  ["--social needs email", "Add email to --identifiers"],
];

const daily = [
  ["npm run dev", "Start the API, and restart it on every change"],
  ["npm run build, npm start", "Build it, and run the build"],
  ["npm test", "Run the tests against TEST_DATABASE_URL, never your own data"],
  ["npm run db:migrate", "Apply new migrations (Prisma and Sequelize)"],
  ["npm run db:undo", "Revert the last migration (Sequelize)"],
  ["docker compose up -d --wait db", "Start only the database"],
  ["docker compose up --build", "Start the database, migrations, and API"],
];

const folders = [
  ["src/models", "Database models. With Prisma: prisma/schema.prisma"],
  ["src/schemas", "Zod schemas that validate requests"],
  ["src/services", "Your business logic, on top of BaseService"],
  ["src/controllers, src/routes", "HTTP code (Express and Fastify)"],
  ["src/<module>", "Module, controller, and service (NestJS)"],
  ["src/auth", "Login, tokens, and guards"],
  ["src/locales", "Error messages in each language"],
  ["src/migrations", "Table changes. With Prisma: prisma/migrations"],
  ["tests", "Tests and factories of every module"],
];

const crudRoutes = [
  ["POST /", "Create"],
  ["GET /", "List, 20 per page"],
  ["GET /:id", "Get one"],
  ["PATCH /:id", "Update"],
  ["DELETE /:id", "Delete"],
];

const authRoutes = [
  ["POST /register", "Create an account and log in"],
  ["POST /login", "Log in with identifier and password"],
  ["POST /login/send-code, /login/code", "Log in with a one-time code"],
  ["POST /google, /apple", "Log in with the provider's idToken"],
  ["POST /refresh", "Get new tokens (jwt and passport)"],
  ["POST /logout, /logout-all", "Log out here, or on every device"],
  ["POST /send-verification, /verify", "Verify an email or phone number"],
  [
    "POST /forgot-password, /reset-password",
    "Choose a new password with a code",
  ],
  ["POST /change-password", "Change it, and log out other devices"],
  ["GET, PATCH /me", "Read or update the profile"],
];

const menu = [
  {
    label: "Start",
    items: [
      ["start", "Create a project"],
      ["layout", "Project layout"],
      ["daily", "Everyday commands"],
    ],
  },
  {
    label: "Command line",
    items: [
      ["commands", "Commands"],
      ["options", "All options"],
      ["add", "Add features later"],
      ["modules", "Modules and fields"],
    ],
  },
  {
    label: "Your API",
    items: [
      ["routes", "Routes and lists"],
      ["errors", "Errors and languages"],
      ["auth", "Login"],
      ["two-factor", "Two-factor login"],
    ],
  },
  {
    label: "More",
    items: [
      ["ai", "AI agents"],
      ["live", "Go live"],
      ["problems", "Problems"],
    ],
  },
];

function Table({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: string[];
  rows: string[][];
}) {
  return (
    <div
      className="mt-4 overflow-x-auto"
      tabIndex={0}
      role="region"
      aria-label={caption}
    >
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-ink-faint/60">
            {head.map((label) => (
              <th
                key={label}
                scope="col"
                className="py-2 pr-4 font-mono text-xs font-normal text-ink-faint"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...values]) => (
            <tr
              key={name + values[0]}
              className="border-b border-grid align-top"
            >
              <th
                scope="row"
                className="py-3 pr-4 font-mono text-[12px] font-normal text-ink"
              >
                {name}
              </th>
              {values.map((value, i) => (
                <td key={i} className="py-3 pr-4 text-ink-dim">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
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
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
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
        <div className="lg:mt-6 lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-12">
          <nav
            aria-label="On this page"
            className="mt-8 grid grid-cols-2 gap-6 border-y border-grid py-6 font-mono text-xs lg:sticky lg:top-6 lg:mt-14 lg:block lg:max-h-[calc(100vh-3rem)] lg:space-y-6 lg:self-start lg:overflow-y-auto lg:border-y-0 lg:py-0"
          >
            {menu.map(({ label, items }) => (
              <div key={label}>
                <p className="text-ink">{label}</p>
                <ul className="mt-2">
                  {items.map(([id, name]) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        className="block py-1.5 text-ink-dim transition-colors hover:text-accent"
                      >
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <article className="min-w-0">
            <h2 id="start" className={h2}>
              Create a project
            </h2>
            <p className={text}>
              You need Node.js 22.12 or newer. This asks about every feature:
            </p>
            <Code>npm create uncjs@latest</Code>
            <p className={text}>
              Or build the command here. It asks nothing, so it also works in
              scripts and CI. With npm, keep the -- before the options:
            </p>
            <CommandBuilder />
            <p className={text}>
              Everything but the framework, language, ORM, and database can{" "}
              <a href="#add" className={link}>
                be added later
              </a>
              .
            </p>

            <h2 id="layout" className={h2}>
              Project layout
            </h2>
            <p className={text}>
              The layout is the same with every framework and ORM. Put business
              logic in services, and add only what BaseService doesn&apos;t
              already do:
            </p>
            <Table
              caption="Folders"
              head={["Folder", "What is in it"]}
              rows={folders}
            />

            <h2 id="daily" className={h2}>
              Everyday commands
            </h2>
            <Table
              caption="Commands inside a project"
              head={["Command", "What it does"]}
              rows={daily}
            />

            <h2 id="commands" className={h2}>
              Commands
            </h2>
            <p className={text}>
              There are three ways to run the same commands. The rest of this
              page uses the short one, unc.
            </p>
            <Table
              caption="Ways to run unc.js"
              head={["How", "Create a project", "Other commands"]}
              rows={ways}
            />
            <Table
              caption="Commands"
              head={["Command", "What it does"]}
              rows={commands}
            />

            <h2 id="options" className={h2}>
              All options
            </h2>
            <h3 className={h3}>Fixed at the start (init only)</h3>
            <Table
              caption="Options that cannot be changed later"
              head={["Option", "Values", "Default"]}
              rows={fixed}
            />
            <h3 className={h3}>At the start or later (init and add)</h3>
            <Table
              caption="Options for init and add"
              head={["Option", "Values", "Default in init"]}
              rows={optional}
            />
            <p className={text}>
              Give several values with commas, such as --login password,otp.
              Usernames need email or phone next to them, because codes are sent
              there. Google and Apple need email. The kind of auth cannot be
              changed once it is chosen.
            </p>
            <h3 className={h3}>How a command runs</h3>
            <Table
              caption="Options that change how a command runs"
              head={["Option", "What it does"]}
              rows={running}
            />

            <h2 id="add" className={h2}>
              Add features later
            </h2>
            <p className={text}>
              Already created the project? Commit your work, then run this in
              the project folder and pick what is missing:
            </p>
            <Code>npx create-uncjs add</Code>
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
                Your code stays. Changes are merged into your files, and any
                file where you changed the same lines is listed for you to
                settle.
              </li>
              <li>
                Your data stays. A migration adds the new columns, and users
                keep their accounts and stay logged in.
              </li>
              <li>
                Packages and .env settings are added. The ones you have never
                change.
              </li>
              <li>It only adds. To remove a feature, delete its code.</li>
            </ul>

            <h2 id="modules" className={h2}>
              Modules and fields
            </h2>
            <p className={text}>
              Each module comes with its model, migration, validation, routes,
              API docs, and tests. --protected makes every route require a
              login.
            </p>
            <Code>
              {`unc generate module authors --fields "name:string:unique"
unc generate module posts --fields "title:string,price:decimal,authorId:ref:authors" --protected
npm run db:migrate`}
            </Code>
            <Table
              caption="Field types"
              head={["Type", "Meaning"]}
              rows={fields}
            />

            <h2 id="routes" className={h2}>
              Routes and lists
            </h2>
            <p className={text}>
              unc generate module posts serves these under /api/v1/posts. Try
              them at http://localhost:3000/docs:
            </p>
            <Table
              caption="Routes of a module"
              head={["Route", "What it does"]}
              rows={crudRoutes}
            />
            <h3 className={h3}>Page, sort, and filter</h3>
            <Code>
              {`GET /api/v1/posts?page=2&limit=50&sort=-price&status=live&include=author`}
            </Code>
            <p className={text}>
              Filters match exact values of string, number, int, boolean, enum,
              and ref fields. A - before the field sorts from high to low, and
              include adds related records. The limit is at most 100, and the
              response has the total:
            </p>
            <Code>
              {`"meta": { "page": 2, "limit": 50, "total": 134, "totalPages": 3 }`}
            </Code>

            <h2 id="errors" className={h2}>
              Errors and languages
            </h2>
            <p className={text}>
              Every error has the same shape. The code never changes, and the
              message follows the Accept-Language header of the request:
            </p>
            <Code>
              {`{
  "success": false,
  "code": "notFound",
  "message": "Event not found",
  "data": []
}`}
            </Code>
            <p className={text}>
              Invalid input returns 400, a missing record 404, and a duplicate
              409. Throw your own from a service, and change the wording in
              src/locales:
            </p>
            <Code>{`throw new AppError('This event is sold out', 409)`}</Code>

            <h2 id="auth" className={h2}>
              Login
            </h2>
            <Table
              caption="Kinds of auth"
              head={["--auth", "Good for"]}
              rows={auths}
            />
            <p className={text}>
              Any of them comes with a User model and these routes under
              /api/v1/auth. You get the ones for the login options you chose.
              The identifier is an email, phone number, or username:
            </p>
            <Table
              caption="Login routes"
              head={["Route", "What it does"]}
              rows={authRoutes}
            />
            <h3 className={h3}>Protect your routes</h3>
            <p className={text}>
              Use --protected for a whole module, or guard a single route:
            </p>
            <Code>
              {`// Express
router.delete('/:id', requireAuth, requireRole('admin'), handler)

// Fastify
app.delete('/:id', { onRequest: [requireAuth, requireRole('admin')] }, handler)

// NestJS
@UseGuards(AuthGuard)
@Roles('admin')
@Delete(':id')`}
            </Code>
            <h2 id="two-factor" className={h2}>
              Two-factor login
            </h2>
            <p className={text}>
              You choose the methods, and each user turns on their own under
              /api/v1/auth/2fa. The first one comes with 10 recovery codes.
              After that, a login returns a token in place of a session, and
              this finishes it:
            </p>
            <Code>
              {`curl -X POST http://localhost:3000/api/v1/auth/2fa/verify \\
  -H "Content-Type: application/json" \\
  -d '{"token":"<token>","method":"totp","code":"123456"}'`}
            </Code>

            <h2 id="ai" className={h2}>
              AI agents
            </h2>
            <p className={text}>
              Install the skill, and Claude Code, Cursor, Codex, Copilot, and
              others know when and how to use unc.js:
            </p>
            <Code>npx skills add 3mo-tony/uncjs</Code>
            <p className={text}>
              Then ask for a new API with Google login, or for a products
              module. Every project also has an AGENTS.md and a CLAUDE.md with
              its conventions. Commands never wait for an answer when there is
              no terminal, and failures exit with a one-line error.
            </p>

            <h2 id="live" className={h2}>
              Go live
            </h2>
            <p className={text}>Set these before other people use your API:</p>
            <Table
              caption="Settings for production"
              head={["Setting", "What it is for"]}
              rows={env}
            />
            <p className={text}>
              Email and SMS codes are printed in the log while you develop. For
              SMS, connect your provider in src/auth/sms.
            </p>

            <h2 id="problems" className={h2}>
              Problems
            </h2>
            <Table
              caption="Errors and what to do"
              head={["Message", "What to do"]}
              rows={problems}
            />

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
        </div>
      </div>
    </main>
  );
}
