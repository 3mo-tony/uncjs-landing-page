type LogoProps = {
  className?: string;
  showWordmark?: boolean;
};

export default function Logo({ className = "", showWordmark = true }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="none"
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
      >
        <rect width="32" height="32" fill="#0F2942" stroke="#1E4266" strokeWidth="1" />
        <path
          stroke="#1E4266"
          strokeWidth="0.5"
          d="M0 8h32M0 16h32M0 24h32M8 0v32M16 0v32M24 0v32"
        />
        <path
          stroke="#FF6B4A"
          strokeWidth="1.5"
          strokeLinecap="square"
          d="M9 10v12M9 10h5a3 3 0 0 1 0 6H9M23 10v12M23 22h-5a3 3 0 0 1 0-6h5"
        />
        <path stroke="#4A6B8A" strokeWidth="1" d="M2 2h6M2 2v6" />
      </svg>
      {showWordmark && (
        <span className="font-mono text-lg font-bold tracking-tight text-ink">
          unc.js
        </span>
      )}
    </span>
  );
}
