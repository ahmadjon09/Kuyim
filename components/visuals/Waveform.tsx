import { cn } from "@/lib/utils";

// Tovush to'lqini ustunchalari. playing bo'lganda jonlanadi, aks holda statik.
export function Waveform({
  bars = 24,
  playing = false,
  progress,
  className,
  barClassName = "bg-ink",
}: {
  bars?: number;
  playing?: boolean;
  // 0-100 berilsa: shu foizgacha bo'lgan ustunchalar to'liq, qolgani xira
  progress?: number;
  className?: string;
  barClassName?: string;
}) {
  const heights = [0.5, 0.8, 0.4, 1, 0.65, 0.9, 0.45, 0.75, 1, 0.55, 0.85, 0.4, 0.7, 0.95, 0.5, 0.8, 0.6, 1, 0.45, 0.75, 0.9, 0.5, 0.65, 0.85];
  return (
    <div className={cn("flex items-center gap-[3px]", playing && "eq-playing", className)} aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "eq-bar w-[4px] rounded-full",
            barClassName,
            progress !== undefined && (i / bars) * 100 > progress && "opacity-30"
          )}
          style={{
            height: `${10 + heights[i % heights.length] * 22}px`,
            animationDelay: `${(i % 7) * 0.09}s`,
            animationDuration: `${0.8 + (i % 5) * 0.12}s`,
          }}
        />
      ))}
    </div>
  );
}
