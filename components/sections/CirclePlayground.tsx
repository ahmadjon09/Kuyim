"use client";

import { useRef, useState } from "react";
import { Circle, GripHorizontal, RectangleHorizontal } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/uz";
import { SceneArt } from "@/components/visuals/SceneArt";
import { Eyebrow } from "./SectionHead";
import { cn } from "@/lib/utils";

// Foydalanuvchi slider/drag bilan videoni doiraga aylantirib ko'radi.
export function CirclePlayground({ t }: { t: Dictionary }) {
  const [value, setValue] = useState(64);
  const previewRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const radiusPct = 4 + value * 0.46; // 4% -> 50%
  const cropScale = 1 + value * 0.0016;

  function valueFromPointer(clientX: number) {
    const el = previewRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const v = Math.round(((clientX - r.left) / r.width) * 100);
    setValue(Math.min(100, Math.max(0, v)));
  }

  return (
    <section id="circle" className="scroll-mt-20 overflow-hidden bg-inkdeep text-white" aria-labelledby="circle-title">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:py-28">
        {/* Playground */}
        <div>
          <div
            ref={previewRef}
            role="img"
            aria-label={`${t.circle.sliderLabel}: ${value}%`}
            onPointerDown={(e) => {
              if (e.pointerType === "mouse" && e.button !== 0) return;
              draggingRef.current = true;
              (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
              valueFromPointer(e.clientX);
            }}
            onPointerMove={(e) => {
              if (draggingRef.current) valueFromPointer(e.clientX);
            }}
            onPointerUp={() => (draggingRef.current = false)}
            onPointerCancel={() => (draggingRef.current = false)}
            className="relative flex aspect-[4/3] cursor-ew-resize touch-none select-none items-center justify-center rounded-[32px] bg-white/5 ring-1 ring-white/15"
            style={{ touchAction: "none" }}
          >
            {/* burchak belgilar */}
            <span className="absolute left-4 top-4 h-6 w-6 rounded-tl-lg border-l-[3px] border-t-[3px] border-white/40" aria-hidden />
            <span className="absolute right-4 top-4 h-6 w-6 rounded-tr-lg border-r-[3px] border-t-[3px] border-white/40" aria-hidden />
            <span className="absolute bottom-4 left-4 h-6 w-6 rounded-bl-lg border-b-[3px] border-l-[3px] border-white/40" aria-hidden />
            <span className="absolute bottom-4 right-4 h-6 w-6 rounded-br-lg border-b-[3px] border-r-[3px] border-white/40" aria-hidden />

            <div
              className="relative overflow-hidden shadow-card will-change-transform"
              style={{
                width: `${100 - value * 0.26}%`,
                aspectRatio: `${1.6 - value * 0.006}`,
                borderRadius: `${radiusPct}%`,
                transition: draggingRef.current ? "none" : "width .18s ease, border-radius .18s ease",
              }}
            >
              <div
                className="absolute inset-0"
                style={{ transform: `scale(${cropScale})`, transition: "transform .18s ease" }}
              >
                <SceneArt scene="mountain" />
              </div>
            </div>

            {/* Drag tutqichi */}
            <span
              className="absolute top-4 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-amber2 text-ink shadow-card ring-4 ring-inkdeep"
              style={{ left: `${8 + value * 0.84}%` }}
              aria-hidden
            >
              <GripHorizontal className="h-5 w-5" />
            </span>
          </div>

          {/* Slider */}
          <div className="mt-6 rounded-[28px] bg-white/5 px-5 pb-4 pt-2 ring-1 ring-white/10">
            <div className="flex items-center justify-between pt-3 text-sm font-bold text-white/70">
              <span className="inline-flex items-center gap-1.5">
                <RectangleHorizontal className="h-4 w-4" aria-hidden /> {t.circle.rectangle}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Circle className="h-4 w-4" aria-hidden /> {t.circle.circle}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              aria-label={t.circle.sliderLabel}
              aria-valuetext={`${value}%`}
              className="kuyim-range"
              style={{ "--fill": `${value}%` } as React.CSSProperties}
            />
            <p className="flex items-center justify-between text-[13px] font-semibold text-white/50">
              <span>{t.circle.dragHint}</span>
              <span className="font-extrabold text-amber2">
                {t.circle.percentLabel}: {value}%
              </span>
            </p>
          </div>
        </div>

        {/* Matn */}
        <div>
          <Eyebrow dark>{t.circle.eyebrow}</Eyebrow>
          <h2 id="circle-title" className="display mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
            {t.circle.title}
          </h2>
          <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-white/70">{t.circle.subtitle}</p>

          <div className="mt-8 flex items-end gap-3" aria-live="polite">
            <span
              className="display bg-gradient-to-r from-violet2 via-coral to-amber2 bg-clip-text text-6xl font-black leading-none text-transparent sm:text-7xl"
            >
              {value}%
            </span>
            <span className="pb-1.5 text-sm font-extrabold uppercase tracking-wider text-white/50">
              {t.circle.percentLabel}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setValue(0)}
              disabled={value === 0}
              className={cn(
                "min-touch inline-flex items-center gap-2 rounded-full px-5 font-bold transition active:scale-95",
                value === 0
                  ? "cursor-not-allowed bg-white/10 text-white/40"
                  : "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20"
              )}
            >
              <RectangleHorizontal className="h-4 w-4" aria-hidden />
              {t.circle.rectangle}
            </button>
            <button
              type="button"
              onClick={() => setValue(100)}
              disabled={value === 100}
              className={cn(
                "min-touch inline-flex items-center gap-2 rounded-full px-5 font-bold transition active:scale-95",
                value === 100
                  ? "cursor-not-allowed bg-white/10 text-white/40"
                  : "bg-gradient-to-r from-violet2 to-coral text-white shadow-glow hover:brightness-110"
              )}
            >
              <Circle className="h-4 w-4" aria-hidden />
              {t.circle.circle}
            </button>
          </div>

          <p className="mt-7 max-w-md text-[15px] font-medium leading-relaxed text-white/55">
            {t.circle.ready}
          </p>
        </div>
      </div>
    </section>
  );
}
