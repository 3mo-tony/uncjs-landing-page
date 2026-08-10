"use client";

import { useState } from "react";

export default function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard unavailable — silently ignore
    }
  }

  return (
    <button
      onClick={handleCopy}
      className="group flex w-full items-start justify-between gap-3 border border-ink-faint/70 bg-panel px-3 py-2.5 text-left font-mono text-[11px] text-ink transition-colors hover:border-accent sm:items-center sm:px-4 sm:py-3 sm:text-sm"
      aria-label={`Copy command: ${command}`}
    >
      <span className="min-w-0 break-all sm:truncate">
        <span className="text-accent">$</span> {command}
      </span>
      <span className="shrink-0 text-[10px] uppercase tracking-wider text-ink-faint group-hover:text-accent">
        {copied ? "copied" : "copy"}
      </span>
    </button>
  );
}
