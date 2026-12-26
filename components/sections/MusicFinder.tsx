"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Pause, Play, RotateCcw } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/uz";
import { Waveform } from "@/components/visuals/Waveform";
import { Eyebrow } from "./SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type Phase = "idle" | "playing" | "paused" | "found";

// Musiqa topish: video kadr (foto) + progress + topilgan trek qatori (lar ro'yxati uslubida).
export function MusicFinder({ t }: { t: Dictionary }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);
  const [fx, setFx] = useState<string | null>(null);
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
    <section id="music" className="scroll-mt-16 bg-white" aria-labelledby="music-title">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:py-24 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal><div>
          <Eyebrow>{t.music.eyebrow}</Eyebrow>
          <h2 id="music-title" className="display mt-3 text-4xl leading-[1.1] text-ink">
            {t.music.title}
          </h2>
          <p className="mt-4 max-w-[460px] text-lg leading-8 text-muted">{t.music.subtitle}</p>
          <p className="mt-6 max-w-[460px] border-l-2 border-accent pl-4 text-[15px] leading-6 text-muted">
            {t.music.note}
          </p>

          <div className="mt-8 flex flex-wrap gap-3" aria-live="polite">
            <button
              type="button"
              onClick={toggle}
              className="min-touch inline-flex items-center gap-2 rounded-[10px] bg-ink px-5 font-semibold text-white transition hover:bg-black active:scale-[0.98]"
            >
              {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
              {playing ? t.music.paused : found ? t.music.retry : t.music.play}
            </button>
            {(phase === "paused" || found) && (
              <button
                type="button"
                onClick={reset}
                className="min-touch inline-flex items-center gap-2 rounded-[10px] border border-line px-4 text-sm font-semibold text-ink transition hover:border-ink/30 active:scale-[0.98]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden />
                {t.music.retry}
              </button>
            )}
          </div>
        </div></Reveal>

        <Reveal delay={120}><div>
          {/* Video kadr */}
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-inkdeep shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/concert.jpg" alt={t.music.trackTitle} className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent" aria-hidden />
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? t.music.paused : t.music.play}
              className="min-touch absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-card transition hover:scale-105 active:scale-95"
            >
              {playing ? (
                <Pause className="h-5 w-5 fill-current" aria-hidden />
              ) : (
                <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden />
              )}
            </button>
            <span className="absolute bottom-4 left-4 right-4">
              <span
                role="progressbar"
                aria-valuenow={Math.round(progress)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={t.music.listeningLabel}
                className="block h-1 overflow-hidden rounded-full bg-white/35"
              >
                <span className="block h-full bg-white transition-[width] duration-100" style={{ width: `${progress}%` }} />
              </span>
              <span className="mt-1.5 block text-[11px] font-semibold text-white/80">
                {phase === "idle" ? "0:00" : `0:${String(Math.floor((progress / 100) * 30)).padStart(2, "0")}`} / 0:30
              </span>
            </span>
          </div>

          {/* Trek qatori */}
          <div className="mt-4 flex items-center gap-3 rounded-xl border border-line bg-white px-3.5 py-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/concert.jpg" alt="" className="h-11 w-11 shrink-0 rounded-lg object-cover" loading="lazy" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold text-ink">{t.music.trackTitle}</p>
              <p className="truncate text-sm text-muted">{t.music.trackArtist}</p>
            </div>
            {(playing || phase === "paused" || found) && (
              <span className="hidden shrink-0 sm:block">
                <Waveform bars={14} playing={playing} progress={progress} barClassName="bg-accent" />
              </span>
            )}
            {found ? (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-accent px-2.5 py-1.5 text-xs font-bold text-white">
                <Check className="h-3.5 w-3.5" aria-hidden />
                {t.music.foundLabel}
              </span>
            ) : (
              <span className={cn("shrink-0 text-sm tabular-nums text-muted")}>0:30</span>
            )}
          </div>

          <div aria-live="polite">
            {found && (
              <p className="toast-in mt-3 text-[15px] leading-6 text-muted">
                <span className="font-semibold text-ink">{t.music.foundLabel}.</span> {t.music.foundBody}
              </p>
            )}
            {playing && <p className="mt-3 text-[15px] font-medium text-muted">{t.music.listeningLabel}…</p>}
          </div>
        </div></Reveal>
      </div>
    </section>
  );
}
