"use client";

import { useState } from "react";
import {
  blocked,
  choose,
  createCommand,
  defaults,
  startCommands,
  type Choices,
} from "@/lib/command";
import Code from "./Code";

const groups: { name: keyof Choices; label: string; options: string[][] }[] = [
  {
    name: "framework",
    label: "Framework",
    options: [
      ["express", "Express"],
      ["fastify", "Fastify"],
      ["nest", "NestJS"],
    ],
  },
  {
    name: "language",
    label: "Language",
    options: [
      ["ts", "TypeScript"],
      ["js", "JavaScript"],
    ],
  },
  {
    name: "orm",
    label: "ORM",
    options: [
      ["prisma", "Prisma"],
      ["sequelize", "Sequelize"],
      ["mongoose", "Mongoose"],
    ],
  },
  {
    name: "database",
    label: "Database",
    options: [
      ["postgres", "PostgreSQL"],
      ["mysql", "MySQL"],
      ["sqlite", "SQLite"],
    ],
  },
  {
    name: "auth",
    label: "Auth",
    options: [
      ["none", "None"],
      ["jwt", "JWT"],
      ["session", "Session"],
      ["passport", "Passport"],
    ],
  },
  {
    name: "identifiers",
    label: "Log in with",
    options: [
      ["email", "Email"],
      ["phone", "Phone"],
      ["username", "Username"],
    ],
  },
  {
    name: "login",
    label: "Log in by",
    options: [
      ["password", "Password"],
      ["otp", "One-time code"],
    ],
  },
  {
    name: "social",
    label: "Social login",
    options: [
      ["google", "Google"],
      ["apple", "Apple"],
    ],
  },
  {
    name: "twoFactor",
    label: "Two-factor login",
    options: [
      ["otp", "One-time code"],
      ["totp", "Authenticator app"],
      ["passkey", "Biometrics"],
    ],
  },
  {
    name: "locales",
    label: "Errors also in",
    options: [
      ["es", "Spanish"],
      ["fr", "French"],
      ["ar", "Arabic"],
    ],
  },
  {
    name: "tools",
    label: "Tools",
    options: [
      ["docker", "Docker"],
      ["eslint", "ESLint"],
      ["prettier", "Prettier"],
      ["husky", "Husky"],
    ],
  },
  {
    name: "manager",
    label: "Run with",
    options: [
      ["npm", "npm"],
      ["pnpm", "pnpm"],
      ["yarn", "yarn"],
      ["bun", "bun"],
    ],
  },
];

export default function CommandBuilder() {
  const [choices, setChoices] = useState(defaults);

  return (
    <>
      <div className="mt-4 grid gap-x-8 gap-y-5 border border-ink-faint/50 p-4 sm:grid-cols-2 sm:p-5">
        {groups.map(({ name, label, options }) => (
          <fieldset key={name} className="min-w-0">
            <legend className="font-mono text-xs text-ink-dim">{label}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {options.map(([value, text]) => {
                const current = choices[name];
                const many = Array.isArray(current);
                const reason = blocked(choices, name, value);
                return (
                  <label key={value} title={reason}>
                    <input
                      type={many ? "checkbox" : "radio"}
                      name={name}
                      checked={
                        many ? current.includes(value) : current === value
                      }
                      disabled={Boolean(reason)}
                      onChange={() =>
                        setChoices((now) => choose(now, name, value))
                      }
                      className="peer sr-only"
                    />
                    <span className="block cursor-pointer select-none border border-ink-faint/50 px-3 py-1.5 font-mono text-xs text-ink-dim transition-colors hover:border-ink peer-checked:border-accent peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent peer-disabled:cursor-not-allowed peer-disabled:border-dashed peer-disabled:opacity-60">
                      {text}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <Code>{createCommand(choices)}</Code>
      <Code>{startCommands(choices)}</Code>
    </>
  );
}
