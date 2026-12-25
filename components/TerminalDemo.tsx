"use client";

import { useEffect, useRef, useState } from "react";

type Line = {
  type: "cmd" | "out" | "dim";
  text: string;
};

const SCRIPT: Line[] = [
  { type: "cmd", text: "npx @3mo.tony/unc.js init events-api" },
  { type: "out", text: "? Framework ………… Express" },
  { type: "out", text: "? Language …………… TypeScript" },
  { type: "out", text: "? ORM ……………………… Mongoose" },
  { type: "out", text: "? Auth …………………… JWT" },
  { type: "out", text: "? Languages ………… English, Arabic" },
  { type: "dim", text: "  scaffolding src/, config, BaseService … done" },
  { type: "cmd", text: "cd events-api" },
  {
    type: "cmd",
    text: 'unc generate module events --fields "name:string,startsAt:date"',
  },
  { type: "dim", text: "  + src/models/events.model.ts" },
  { type: "dim", text: "  + src/services/events.service.ts" },
  { type: "dim", text: "  + src/controllers/events.controller.ts" },
  { type: "dim", text: "  + src/routes/events.routes.ts" },
  { type: "dim", text: "  + src/swagger/paths/events.paths.ts" },
  { type: "dim", text: "  + tests/events.test.ts" },
  { type: "dim", text: "  ~ src/routes/index.ts  (mounted)" },
  { type: "cmd", text: "npm run dev" },
  { type: "out", text: "  API ready → /api/v1/events" },
  { type: "out", text: "  API docs  → /docs" },
];

const TYPE_SPEED = 26;
const LINE_PAUSE = 260;

export default function TerminalDemo() {
  const [visibleLines, setVisibleLines] = useState<
    { text: string; type: Line["type"]; done: boolean }[]
  >([]);
  const started = useRef(false);
  const reduceMotion = useRef(false);

  useEffect(() => {
    reduceMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (started.current) return;
    started.current = true;

    if (reduceMotion.current) {
      setVisibleLines(SCRIPT.map((l) => ({ ...l, done: true })));
      return;
    }

    let cancelled = false;

    async function run() {
      for (let i = 0; i < SCRIPT.length; i++) {
        const line = SCRIPT[i];
        if (cancelled) return;

        if (line.type === "cmd") {
          setVisibleLines((prev) => [
            ...prev,
            { text: "", type: line.type, done: false },
          ]);
          for (let c = 1; c <= line.text.length; c++) {
            if (cancelled) return;
            await sleep(TYPE_SPEED);
            setVisibleLines((prev) => {
              const next = [...prev];
              next[next.length - 1] = {
                text: line.text.slice(0, c),
                type: line.type,
                done: false,
              };
              return next;
            });
          }
          setVisibleLines((prev) => {
            const next = [...prev];
            next[next.length - 1] = { ...next[next.length - 1], done: true };
            return next;
          });
          await sleep(LINE_PAUSE);
        } else {
          await sleep(90);
          setVisibleLines((prev) => [
            ...prev,
            { text: line.text, type: line.type, done: true },
          ]);
        }
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="reg-mark overflow-hidden border border-ink-faint/70 bg-[#081627] shadow-[0_0_0_1px_rgba(30,66,102,0.4)]">
      <div className="flex items-center justify-between gap-3 border-b border-ink-faint/50 bg-panel px-3 py-2 sm:px-4">
        <div className="flex shrink-0 items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full border border-ink-faint/70" />
          <span className="h-2.5 w-2.5 rounded-full border border-ink-faint/70" />
          <span className="h-2.5 w-2.5 rounded-full border border-ink-faint/70" />
        </div>
        <span className="truncate font-mono text-[10px] tracking-wider text-ink-faint sm:text-[11px]">
          events-api — unc
        </span>
      </div>
      <div className="min-h-[220px] overflow-x-auto px-3 py-3 font-mono text-[11px] leading-relaxed sm:min-h-[280px] sm:px-4 sm:py-4 sm:text-[13px]">
        {visibleLines.map((line, i) => (
          <div key={i} className="break-words whitespace-pre-wrap">
            {line.type === "cmd" ? (
              <span>
                <span className="text-accent">$ </span>
                <span className="text-ink">{line.text}</span>
                {!line.done && (
                  <span className="ml-0.5 inline-block h-3.5 w-[7px] animate-pulse bg-accent align-middle" />
                )}
              </span>
            ) : line.type === "out" ? (
              <span className="text-ink-dim">{line.text}</span>
            ) : (
              <span className="text-ink-faint">{line.text}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function sleep(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}
