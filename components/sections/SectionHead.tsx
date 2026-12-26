import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Bo'lim kichik sarlavhasi: oddiy sentence-case, uppercase/tracking yo'q.
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={cn("text-[15px] font-semibold", dark ? "text-white/60" : "text-accent")}>
      {children}
    </p>
  );
}
