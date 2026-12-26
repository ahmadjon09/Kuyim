import { cn } from "@/lib/utils";

// Logotip: halqa + tovush ustunchalari. Rang — joriy rang (monoxrom, gradientsiz).
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" role="img" aria-label="Kuyim" className={className} fill="none">
      <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="3" />
      <g fill="currentColor">
        <rect x="12" y="17" width="3" height="6" rx="1.5" />
        <rect x="17" y="13" width="3" height="14" rx="1.5" />
        <rect x="22" y="15.5" width="3" height="9" rx="1.5" />
        <rect x="27" y="18.5" width="3" height="3" rx="1.5" transform="translate(-1.5 0)" />
      </g>
    </svg>
  );
}

export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2",
        dark ? "text-ink" : "text-white",
        className
      )}
    >
      <LogoMark className="h-7 w-7 shrink-0" />
      <span className="text-[18px] font-extrabold tracking-tight">
        Kuyim<span className={dark ? "text-muted" : "text-white/50"}>.uz</span>
      </span>
    </span>
  );
}
