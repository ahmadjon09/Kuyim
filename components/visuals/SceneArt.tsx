import { cn } from "@/lib/utils";

// Namuna video muqovalari: yengil SVG sahnalar (rasm fayllari kerak emas).
const SCENES = {
  concert: (
    <>
      <rect width="400" height="300" fill="#5B3DF5" />
      <circle cx="310" cy="70" r="90" fill="#FF3D6E" opacity="0.85" />
      <circle cx="70" cy="250" r="110" fill="#FFB020" opacity="0.55" />
      <g fill="#14123A" opacity="0.9">
        {[...Array(9)].map((_, i) => (
          <rect key={i} x={36 + i * 40} y={205 - (i % 3) * 14} width="16" height={86 + (i % 3) * 14} rx="8" />
        ))}
      </g>
      <circle cx="200" cy="110" r="46" fill="#F3F4FF" />
      <circle cx="200" cy="110" r="30" fill="none" stroke="#5B3DF5" strokeWidth="4" strokeDasharray="5 6" />
      <circle cx="200" cy="110" r="10" fill="#FF3D6E" />
      <g fill="#F3F4FF">
        {[...Array(7)].map((_, i) => (
          <rect key={i} x={150 + i * 16} y={102 + (i % 2) * 6} width="6" height={16 - (i % 2) * 6} rx="3" />
        ))}
      </g>
    </>
  ),
  mountain: (
    <>
      <rect width="400" height="300" fill="#FFB020" />
      <rect y="170" width="400" height="130" fill="#5B3DF5" />
      <circle cx="320" cy="72" r="34" fill="#F3F4FF" />
      <path d="M0 210 L120 110 L220 190 L300 120 L400 200 V300 H0 Z" fill="#14123A" />
      <path d="M120 110 L142 132 L120 146 L98 132 Z" fill="#F3F4FF" />
      <path d="M300 120 L318 138 L300 150 L282 138 Z" fill="#F3F4FF" opacity="0.85" />
      <g fill="#FF3D6E">
        <circle cx="90" cy="250" r="5" />
        <circle cx="210" cy="262" r="4" />
        <circle cx="330" cy="248" r="5" />
      </g>
    </>
  ),
  city: (
    <>
      <rect width="400" height="300" fill="#14123A" />
      <circle cx="88" cy="64" r="26" fill="#F3F4FF" />
      {[...Array(6)].map((_, i) => (
        <rect key={i} x={20 + i * 64} y={110 + (i % 3) * 26} width="44" height={200 - (i % 3) * 26} fill={i % 2 ? "#5B3DF5" : "#FF3D6E"} opacity="0.92" />
      ))}
      <g fill="#FFB020">
        {[...Array(18)].map((_, i) => (
          <rect key={i} x={30 + (i % 6) * 64} y={128 + Math.floor(i / 6) * 40 + (i % 2) * 8} width="9" height="12" rx="2" />
        ))}
      </g>
      <rect y="272" width="400" height="28" fill="#0B0A28" />
    </>
  ),
} as const;

export type SceneId = keyof typeof SCENES;

export function SceneArt({
  scene,
  className,
  title = "",
}: {
  scene: SceneId;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={cn("h-full w-full", className)}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {SCENES[scene]}
    </svg>
  );
}
