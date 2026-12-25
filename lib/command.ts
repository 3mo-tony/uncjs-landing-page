export type Choices = {
  manager: string;
  framework: string;
  language: string;
  orm: string;
  database: string;
  auth: string;
  identifiers: string[];
  login: string[];
  social: string[];
  twoFactor: string[];
  locales: string[];
  tools: string[];
};

export const defaults: Choices = {
  manager: "npm",
  framework: "express",
  language: "ts",
  orm: "prisma",
  database: "postgres",
  auth: "jwt",
  identifiers: ["email"],
  login: ["password"],
  social: [],
  twoFactor: [],
  locales: [],
  tools: ["docker", "eslint", "prettier"],
};

/** Why an option cannot be chosen now, or undefined when it can. The CLI has the same rules. */
export function blocked(
  choices: Choices,
  name: keyof Choices,
  value: string,
): string | undefined {
  const { framework, orm, auth, identifiers, login } = choices;
  if (value === "js" && framework === "nest")
    return "NestJS is TypeScript only";
  if (value === "passport" && framework === "fastify")
    return "Passport is not available for Fastify";
  if (name === "database" && orm === "mongoose") return "Mongoose uses MongoDB";
  if (
    ["identifiers", "login", "social", "twoFactor"].includes(name) &&
    auth === "none"
  )
    return "Choose an auth first";
  if (name === "social" && !identifiers.includes("email"))
    return "Google and Apple need email";
  if (name === "login" && login.length === 1 && login[0] === value)
    return "At least one is needed";
  if (
    name === "identifiers" &&
    value !== "username" &&
    !identifiers.some((other) => other !== value && other !== "username")
  )
    return identifiers.includes(value) ? "Email or phone is needed" : undefined;
}

/** Changes one option, and drops what no longer fits with it. */
export function choose(
  choices: Choices,
  name: keyof Choices,
  value: string,
): Choices {
  const current = choices[name];
  const next = {
    ...choices,
    [name]: !Array.isArray(current)
      ? value
      : current.includes(value)
        ? current.filter((other) => other !== value)
        : [...current, value],
  };
  if (next.framework === "nest") next.language = "ts";
  if (next.framework === "fastify" && next.auth === "passport")
    next.auth = "jwt";
  if (!next.identifiers.includes("email")) next.social = [];
  return next;
}

export function createCommand(choices: Choices): string {
  const { manager, language, orm, auth, tools } = choices;
  const list = (option: string, values: string[], standard = "") =>
    values.join() === standard ? "" : `--${option} ${values.join()}`;
  const lines = [
    manager === "npm"
      ? "npm create uncjs@latest my-api -- --yes"
      : `${manager} create uncjs my-api --yes`,
    [
      `--framework ${choices.framework}`,
      language === "js" && "--language js",
      `--orm ${orm}`,
      orm !== "mongoose" && `--database ${choices.database}`,
    ],
    auth !== "none" && [
      `--auth ${auth}`,
      list("identifiers", choices.identifiers, "email"),
      list("login", choices.login, "password"),
    ],
    auth !== "none" && [
      list("social", choices.social),
      list("2fa", choices.twoFactor),
    ],
    [
      list("locales", choices.locales),
      ...["docker", "eslint", "prettier"].map(
        (tool) => !tools.includes(tool) && `--no-${tool}`,
      ),
      tools.includes("husky") && "--husky",
    ],
  ];
  return lines
    .map((line) =>
      Array.isArray(line) ? line.filter(Boolean).join(" ") : line,
    )
    .filter(Boolean)
    .join(" \\\n  ");
}

export function startCommands({ orm, database, tools }: Choices): string {
  const server = orm === "mongoose" || database !== "sqlite";
  return [
    "cd my-api",
    server &&
      (tools.includes("docker")
        ? "docker compose up -d --wait db"
        : "# Set DATABASE_URL in .env to your database"),
    orm !== "mongoose" && "npm run db:migrate",
    "npm run dev   # API docs at http://localhost:3000/docs",
  ]
    .filter(Boolean)
    .join("\n");
}
