import CopyButton from "./CopyButton";

export default function Code({ children }: { children: string }) {
  return (
    <div className="mt-4 flex border border-ink-faint/50 bg-panel">
      <pre className="min-w-0 flex-1 whitespace-pre-wrap break-words py-3 pl-4 font-mono text-[12px] leading-relaxed text-ink sm:text-[13px]">
        <code>{children}</code>
      </pre>
      <CopyButton text={children} />
    </div>
  );
}
