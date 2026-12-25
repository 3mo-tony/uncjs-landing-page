export default function Code({ children }: { children: string }) {
  return (
    <pre className="mt-4 whitespace-pre-wrap break-words border border-ink-faint/50 bg-panel px-4 py-3 font-mono text-[12px] leading-relaxed text-ink sm:text-[13px]">
      <code>{children}</code>
    </pre>
  );
}
