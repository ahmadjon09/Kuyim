"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Pause, Play, RotateCcw } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/uz";
import { SceneArt } from "@/components/visuals/SceneArt";
import { Vinyl, Waveform } from "@/components/visuals/Vinyl";
import { Eyebrow } from "./SectionHead";
import { cn } from "@/lib/utils";

type Phase = "idle" | "playing" | "paused" | "found";

export function MusicFinder({ t }: { t: Dictionary }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    },
    []
  );

  function start() {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setPhase("playing");
    timerRef.current = window.setInterval(() => {
      setProgress((p) => {
        const next = p + 2;
        if (next >= 100) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          setPhase("found");
          return 100;
        }
        return next;
      });
    }, 55);
  }

  function toggle() {
    if (phase === "playing") {
      if (timerRef.current) window.clearInterval(timerRef.current);
      setPhase("paused");
    } else if (phase === "found") {
      setProgress(0);
      start();
    } else {
      start();
    }
  }

  function reset() {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setProgress(0);
    setPhase("idle");
  }

  const playing = phase === "playing";
  const found = phase === "found";

  return (
    <section id="music" className="scroll-mt-20 bg-white" aria-labelledby="music-title">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8 lg:py-28">
        <div>
          <Eyebrow>{t.music.eyebrow}</Eyebrow>
          <h2 id="music-title" className="display mt-4 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
            {t.music.title}
          </h2>
          <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-muted">{t.music.subtitle}</p>
          <p className="mt-6 max-w-lg rounded-3xl bg-ice px-5 py-4 text-[15px] font-semibold leading-relaxed text-ink ring-1 ring-ink/5">
            {t.music.note}
          </p>
          <div className="mt-7 flex flex-wrap gap-3" aria-live="polite">
            <button
              type="button"
              onClick={toggle}
              className="min-touch inline-flex items-center gap-2 rounded-full bg-ink px-6 font-bold text-ice transition hover:bg-violet2 active:scale-95"
            >
              {playing ? <Pause className="h-5 w-5" aria-hidden /> : <Play className="h-5 w-5" aria-hidden />}
              {playing ? t.music.paused : found ? t.music.retry : t.music.play}
            </button>
            {(phase === "paused" || found) && (
              <button
                type="button"
                onClick={reset}
                className="min-touch inline-flex items-center gap-2 rounded-full bg-ink/5 px-5 text-sm font-bold text-ink transition hover:bg-ink/10 active:scale-95"
              >
                <RotateCcw className="h-4 w-4" aria-hidden />
                {t.music.retry}
              </button>
            )}
          </div>
        </div>

        <div>
          {/* Video pleyer kartasi */}
          <div className="relative overflow-hidden rounded-[32px] bg-inkdeep shadow-card">
            <div className="relative aspect-video">
              <div className={cn("absolute inset-0", playing && "animate-drift")}>
                <SceneArt scene="concert" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-inkdeep/70 via-transparent to-transparent" aria-hidden />
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? t.music.paused : t.music.play}
                className="min-touch absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink shadow-card transition hover:scale-105 active:scale-95"
              >
                {playing ? (
                  <Pause className="h-7 w-7 fill-current" aria-hidden />
                ) : (
                  <Play className="ml-1 h-7 w-7 fill-current" aria-hidden />
                )}
              </button>
              <span className="absolute bottom-4 left-4 right-4 sm:right-auto">
                <span
                  role="progressbar"
                  aria-valuenow={Math.round(progress)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={t.music.listeningLabel}
                  className="block h-2 overflow-hidden rounded-full bg-white/30"
                >
                  <span
                    className="block h-full rounded-full bg-gradient-to-r from-violet2 via-coral to-amber2 transition-[width] duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </span>
              </span>
            </div>
          </div>

          {/* Tovush to'lqini */}
          <div className="mt-6 flex items-center justify-between gap-4 rounded-[28px] bg-ice px-5 py-4 ring-1 ring-ink/5">
            <p className="text-sm font-extrabold text-ink">
              {playing ? t.music.listeningLabel : found ? t.music.foundLabel : phase === "paused" ? t.music.paused : t.music.play}
              <span className="block text-xs font-bold text-muted">
                {phase === "idle" ? "0:30" : `0:${String(Math.floor((progress / 100) * 30)).padStart(2, "0")} / 0:30`}
              </span>
            </p>
            <Waveform bars={26} playing={playing} barClassName={found ? "bg-coral" : "bg-violet2"} />
          </div>

          {/* Topilgan trek kartasi */}
          <div aria-live="polite">
            {found && (
              <div className="toast-in mt-4 flex items-center gap-4 rounded-[28px] bg-ink px-5 py-4 text-white shadow-card">
                <Vinyl className="h-14 w-14 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber2">
                    <CheckCircle2 className="h-4 w-4" aria-hidden />
                    {t.music.foundLabel}
                  </p>
                  <p className="truncate text-lg font-extrabold leading-snug">{t.music.trackTitle}</p>
                  <p className="truncate text-sm font-semibold text-white/60">{t.music.trackArtist}</p>
                  <p className="mt-0.5 text-sm font-medium text-white/70">{t.music.foundBody}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
