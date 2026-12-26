import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// CSS 3D telefon ramkasi. Ichidagi ekran jonli (statik rasm emas).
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
        "relative w-[280px] max-w-full rounded-[46px] bg-inkdeep p-[10px] shadow-phone ring-1 ring-white/10",
        className
      )}
    >
      {/* yon tugmalar */}
      <span className="absolute -left-[2px] top-28 h-14 w-[3px] rounded-full bg-inkdeep" aria-hidden />
      <span className="absolute -right-[2px] top-36 h-20 w-[3px] rounded-full bg-inkdeep" aria-hidden />
      <div
        className={cn(
          "relative aspect-[9/19] overflow-hidden rounded-[38px] bg-ice",
          screenClassName
        )}
      >
        {/* notch */}
        <span className="absolute left-1/2 top-2 z-30 h-[22px] w-24 -translate-x-1/2 rounded-full bg-inkdeep" aria-hidden />
        {children}
      </div>
    </div>
  );
}
