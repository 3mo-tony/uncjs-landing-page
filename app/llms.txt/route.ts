import { guides } from "@/lib/guides";
import { getSiteUrl, siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const links = guides.map(
    ({ slug, title, description }) =>
      `- [${title}](${getSiteUrl()}/guides/${slug}): ${description}`
  );
  const text = `# unc.js

> ${siteConfig.description}

Create a project without prompts:

    npx @3mo.tony/unc.js init my-api --yes --framework <express|fastify|nest> --orm <mongoose|prisma|sequelize> --database <postgres|mysql|sqlite> --auth <none|jwt|session|passport>

Or: npm create uncjs@latest my-api -- --yes, with the same options (npm needs the "--"). npx create-uncjs also runs add and generate.

Login options, with --auth, one or more values each: --identifiers email,phone,username --login password,otp --social google,apple --2fa otp,totp,passkey

Add login options, languages, Docker or linting to an existing project, with the same flags (the framework, language, ORM and database cannot be changed):

    npx @3mo.tony/unc.js add --auth jwt --social google --2fa totp
    npm run db:migrate

Add a CRUD module from the project root:

    npx @3mo.tony/unc.js generate module products --fields "name:string:unique,price:decimal,status:enum:draft/live,categoryId:ref:categories"
    npm run db:migrate

Field types: string, text, number, int, decimal, boolean, date, enum:a/b, ref:<module>, and lists such as string[]. Options: optional, unique. Mongoose always uses MongoDB, so leave --database out.

## Guides

${links.join("\n")}

## Docs

- [Docs](${getSiteUrl()}/docs): commands, options, login, and going live
- [Command reference](${siteConfig.docsUrl}): every command, option, and error
- [Source code](${siteConfig.githubUrl})
- [npm package](${siteConfig.npmUrl})
`;
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
