import { cn } from "@/lib/utils";

// Aylanadigan vinil plastinka (CSS animatsiya bilan).
export function Vinyl({
  className,
  spinning = true,
  label = "K",
}: {
  className?: string;
  spinning?: boolean;
  label?: string;
}) {
  return (
    <div
      className={cn("relative rounded-full", className)}
      style={{
        background:
          "radial-gradient(circle at 35% 32%, #3a3768 0%, #14123A 52%, #0B0A28 100%)",
        boxShadow: "inset 0 0 0 2px rgba(243,244,255,.08), 0 18px 40px -14px rgba(11,10,40,.6)",
      }}
      aria-hidden="true"
    >
      <div className={cn("absolute inset-0 rounded-full", spinning && "animate-spin-slow")}>
        {[82, 68, 54].map((s) => (
          <div
            key={s}
            className="absolute rounded-full border border-white/10"
            style={{ inset: `${(100 - s) / 2}%` }}
          />
        ))}
        <div
          className="absolute inset-[31%] rounded-full flex items-center justify-center"
          style={{ background: "linear-gradient(135deg,#5B3DF5,#FF3D6E 60%,#FFB020)" }}
        >
          <span className="display text-white font-extrabold text-sm sm:text-base">{label}</span>
        </div>
        <div className="absolute left-1/2 top-[6%] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-ice" />
      </div>
      <div className="absolute left-1/2 top-1/2 h-[9%] w-[9%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ice" />
    </div>
  );
}

// Tovush to'lqini ustunchalari. playing=true bo'lsa jonlanadi.
export function Waveform({
  bars = 28,
  playing = false,
  className,
  barClassName = "bg-violet2",
}: {
  bars?: number;
  playing?: boolean;
  className?: string;
  barClassName?: string;
}) {
  const heights = [0.5, 0.8, 0.4, 1, 0.65, 0.9, 0.45, 0.75, 1, 0.55, 0.85, 0.4, 0.7, 0.95, 0.5, 0.8, 0.6, 1, 0.45, 0.75, 0.9, 0.5, 0.65, 0.85, 0.4, 0.7, 0.55, 0.8];
  return (
    <div
      className={cn("flex items-center gap-[3px]", playing && "eq-playing", className)}
      aria-hidden="true"
    >
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className={cn("eq-bar w-[5px] rounded-full", barClassName)}
          style={{
            height: `${14 + heights[i % heights.length] * 30}px`,
            animationDelay: `${(i % 7) * 0.09}s`,
            animationDuration: `${0.75 + (i % 5) * 0.12}s`,
          }}
        />
      ))}
    </div>
  );
}
