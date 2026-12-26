"use client";

import { useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/uz";
import { Eyebrow } from "./SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

// Oldin / keyin taqqoslash: chap — to'rtburchak foto, o'ng — dumaloq kadr.
// Ajratgichni drag yoki slider bilan suriladi. Scroll/morfing gimmicklari yo'q.
export function CirclePlayground({ t }: { t: Dictionary }) {
  const [pos, setPos] = useState(55);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  function posFromPointer(clientX: number) {
    const el = frameRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const v = Math.round(((clientX - r.left) / r.width) * 100);
    setPos(Math.min(96, Math.max(4, v)));
  }

  return (
    <section id="circle" className="scroll-mt-16 bg-white" aria-labelledby="circle-title">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:py-24 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <Reveal><div>
          <div
            ref={frameRef}
            role="img"
            aria-label={`${t.circle.sliderLabel}: ${pos}%`}
            onPointerDown={(e) => {
              if (e.pointerType === "mouse" && e.button !== 0) return;
              setDragging(true);
              (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
              posFromPointer(e.clientX);
            }}
            onPointerMove={(e) => {
              if (dragging) posFromPointer(e.clientX);
            }}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            className="relative aspect-[16/10] cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl bg-inkdeep shadow-card"
            style={{ touchAction: "none" }}
          >
            {/* Dumaloq versiya (fon qatlam) */}
            <div className="absolute inset-0 flex items-center justify-center" aria-hidden>
              <div className="aspect-square h-[78%] overflow-hidden rounded-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/creator.jpg" alt="" className="h-full w-full object-cover" draggable={false} loading="lazy" />
              </div>
            </div>

            {/* To'rtburchak versiya (chapda clip bilan) */}
            <div
              className="absolute inset-0"
              style={{
                clipPath: `inset(0 ${100 - pos}% 0 0)`,
                transition: dragging ? "none" : "clip-path 0.45s cubic-bezier(0.22,1,0.36,1)",
              }}
              aria-hidden
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/creator.jpg" alt="" className="h-full w-full object-cover" draggable={false} loading="lazy" />
            </div>

            <span className="absolute left-3 top-3 rounded-md bg-black/55 px-2 py-1 text-xs font-semibold text-white">
              {t.circle.rectangle}
            </span>
            <span className="absolute right-3 top-3 rounded-md bg-black/55 px-2 py-1 text-xs font-semibold text-white">
              {t.circle.circle}
            </span>

            {/* Ajratgich */}
            <span className="absolute inset-y-0 w-[2px] bg-white shadow" style={{ left: `${pos}%` }} aria-hidden />
            <span
              className="absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-card"
              style={{ left: `${pos}%` }}
              aria-hidden
            >
              <MoveHorizontal className="h-5 w-5" />
            </span>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <input
              type="range"
              min={4}
              max={96}
              step={1}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label={t.circle.sliderLabel}
              aria-valuetext={`${pos}%`}
              className="kuyim-range flex-1"
              style={{ "--fill": `${pos}%` } as React.CSSProperties}
            />
            <span className="w-16 shrink-0 text-right text-sm font-semibold tabular-nums text-ink" aria-live="polite">
              {pos}%
            </span>
          </div>
          <p className="text-sm text-muted">{t.circle.dragHint}</p>
        </div></Reveal>

        <Reveal delay={120}><div>
          <Eyebrow>{t.circle.eyebrow}</Eyebrow>
          <h2 id="circle-title" className="display mt-3 text-4xl leading-[1.1] text-ink">
            {t.circle.title}
          </h2>
          <p className="mt-4 max-w-[460px] text-lg leading-8 text-muted">{t.circle.subtitle}</p>
          <p className="mt-6 max-w-[460px] text-[15px] leading-6 text-muted">{t.circle.ready}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setPos(4)}
              disabled={pos === 4}
              className={cn(
                "min-touch rounded-[10px] border px-4 text-sm font-semibold transition active:scale-[0.98]",
                pos === 4
                  ? "cursor-not-allowed border-line text-muted"
                  : "border-line text-ink hover:border-ink/30"
              )}
            >
              {t.circle.rectangle}
            </button>
            <button
              type="button"
              onClick={() => setPos(96)}
              disabled={pos === 96}
              className={cn(
                "min-touch rounded-[10px] px-4 text-sm font-semibold transition active:scale-[0.98]",
                pos === 96
                  ? "cursor-not-allowed bg-ink/40 text-white"
                  : "bg-ink text-white hover:bg-black"
              )}
            >
              {t.circle.circle}
            </button>
          </div>
        </div></Reveal>
      </div>
    </section>
  );
}
