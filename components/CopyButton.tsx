"use client";

import { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // The browser refused access to the clipboard. The text can still be selected.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy code"
      className="shrink-0 self-start px-3 py-3 font-mono text-[10px] uppercase tracking-wider text-ink-dim transition-colors hover:text-accent"
    >
      <span aria-live="polite">{copied ? "copied" : "copy"}</span>
    </button>
  );
}
