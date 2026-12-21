type Field = { label: string; value: string };

const fields: Field[] = [
  { label: "DWG", value: "unc.js" },
  { label: "REV", value: "1.0.4" },
  { label: "SCALE", value: "npx" },
  { label: "DRAWN BY", value: "3mo-tony" },
  { label: "LIC", value: "MIT" },
];

export default function TitleBlock({ className = "" }: { className?: string }) {
  return (
    <div
      className={`overflow-x-auto border border-ink-faint/60 bg-panel/80 backdrop-blur-sm font-mono text-[9px] text-ink-dim sm:text-xs ${className}`}
    >
      <div className="grid min-w-[280px] grid-cols-5 border-b border-ink-faint/60">
        {fields.map((f) => (
          <div
            key={f.label}
            className="border-r border-ink-faint/60 px-1.5 py-1 tracking-wider text-ink-faint last:border-r-0 sm:px-2"
          >
            {f.label}
          </div>
        ))}
      </div>
      <div className="grid min-w-[280px] grid-cols-5">
        {fields.map((f) => (
          <div
            key={f.value}
            className="truncate border-r border-ink-faint/60 px-1.5 py-1.5 text-ink last:border-r-0 sm:px-2"
          >
            {f.value}
          </div>
        ))}
      </div>
    </div>
  );
}
