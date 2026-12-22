import type { SVGProps } from "react";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
};

/** "unc" lettering between curly braces. */
export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-20 7.5 103 48"
      fill="none"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path className="logo-un" pathLength="1" stroke="#EAF2FA" d="M4 22v11a8 8 0 0 0 16 0v-3a8 8 0 0 1 16 0v11" />
      <path className="logo-c" pathLength="1" stroke="#FF6B4A" d="M59 25a9.5 9.5 0 1 0 0 13" />
      <path
        className="logo-open"
        stroke="#FF6B4A"
        d="M-5 11.5c-5 0-6 2-6 6v7c0 4-1 6-5 7c4 1 5 3 5 7v7c0 4 1 6 6 6"
      />
      <path
        className="logo-close"
        stroke="#FF6B4A"
        d="M68 11.5c5 0 6 2 6 6v7c0 4 1 6 5 7c-4 1-5 3-5 7v7c0 4-1 6-6 6"
      />
    </svg>
  );
}

export default function Logo({ className = "", showWordmark = true }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      <LogoMark className="h-9 w-auto shrink-0" />
      {showWordmark && (
        <span className="font-mono text-lg font-bold tracking-tight text-ink">
          <span className="sr-only">unc</span>.js
        </span>
      )}
    </span>
  );
}
