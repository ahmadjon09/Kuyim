import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em]",
        dark ? "text-amber2" : "text-coral"
      )}
    >
      <span className={cn("h-[3px] w-8 rounded-full", dark ? "bg-amber2" : "bg-coral")} aria-hidden />
      {children}
    </p>
  );
}
