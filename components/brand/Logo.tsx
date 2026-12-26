import { cn } from "@/lib/utils";

// Kuyim logotipi: vinil doirasi + tovush to'lqini belgisi.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Kuyim" className={className}>
      <defs>
        <linearGradient id="kuyim-lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5B3DF5" />
          <stop offset="55%" stopColor="#FF3D6E" />
          <stop offset="100%" stopColor="#FFB020" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="21" fill="url(#kuyim-lg)" />
      <circle cx="24" cy="24" r="14.5" fill="none" stroke="#F3F4FF" strokeWidth="1.6" opacity="0.55" strokeDasharray="3 4" />
      <g fill="#F3F4FF">
        <rect x="15.5" y="20" width="3" height="8" rx="1.5" />
        <rect x="20.5" y="15.5" width="3" height="17" rx="1.5" />
        <rect x="25.5" y="18.5" width="3" height="11" rx="1.5" />
        <rect x="30.5" y="21.5" width="3" height="5" rx="1.5" />
      </g>
      <circle cx="24" cy="24" r="2.4" fill="#14123A" />
    </svg>
  );
}

export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-9 w-9 shrink-0" />
      <span
        className={cn(
          "display text-[17px] font-extrabold tracking-tight",
          dark ? "text-ink" : "text-white"
        )}
      >
        kuyim<span className="text-coral">.uz</span>
      </span>
    </span>
  );
}
