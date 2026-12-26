import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Telefon ramkasi: tekis, jiddiy. Ekranni komponent egasi to'ldiradi.
export function PhoneFrame({
  children,
  className,
  screenClassName,
}: {
  children: ReactNode;
  className?: string;
  screenClassName?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-[300px] max-w-full rounded-[44px] bg-inkdeep p-[10px] shadow-phone ring-1 ring-black/30",
        className
      )}
    >
      <div
        className={cn(
          "relative aspect-[9/19] overflow-hidden rounded-[36px] bg-surface",
          screenClassName
        )}
      >
        <span className="absolute left-1/2 top-2 z-30 h-[20px] w-24 -translate-x-1/2 rounded-full bg-inkdeep" aria-hidden />
        {children}
      </div>
    </div>
  );
}
