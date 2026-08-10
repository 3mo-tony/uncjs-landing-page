"use client";

import { useState } from "react";
import Logo from "./Logo";

const links = [
  { href: "#how-it-works", label: "how-it-works" },
  { href: "#orm-support", label: "orm-support" },
  {
    href: "https://github.com/3mo-tony/uncjs/blob/main/COMMANDS.md",
    label: "docs",
    external: true,
  },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-20 border-b border-grid/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5">
        <a href="#top" className="flex items-baseline gap-2 font-mono text-ink">
          <Logo />
          <span className="hidden text-[11px] text-ink-faint sm:inline">
            /ʌŋk/
          </span>
        </a>

        <div className="flex items-center gap-3 sm:gap-6">
          <div className="hidden items-center gap-6 font-mono text-xs text-ink-dim md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
                className="transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="https://github.com/3mo-tony/uncjs"
            target="_blank"
            rel="noreferrer"
            className="border border-ink-faint/70 px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
          >
            github ↗
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1 border border-ink-faint/70 md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span
              className={`block h-px w-4 bg-ink transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`}
            />
            <span
              className={`block h-px w-4 bg-ink transition-opacity ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-px w-4 bg-ink transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-grid/80 bg-bg px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 font-mono text-xs text-ink-dim">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
                onClick={() => setOpen(false)}
                className="border border-ink-faint/40 px-3 py-2 transition-colors hover:border-accent hover:text-accent"
              >
                {link.label}
                {link.external ? " ↗" : ""}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
