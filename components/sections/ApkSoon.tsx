"use client";

import { useEffect, useRef, useState } from "react";
import {
  AudioLines,
  CheckCircle2,
  Headphones,
  Pause,
  Play,
  Radio,
  Send,
} from "lucide-react";
import { BOT_URL } from "@/lib/config/site";
import type { Dictionary } from "@/lib/i18n/uz";
import { PhoneFrame } from "@/components/ui/Phone";
import { Vinyl, Waveform } from "@/components/visuals/Vinyl";
import { Eyebrow } from "./SectionHead";
import { cn } from "@/lib/utils";

type ListenPhase = "idle" | "listening" | "found";

// APK bo'limi: boshqa kayfiyat — qorong'i sahna, player va eshitib topish animatsiyasi.
export function ApkSoon({ t }: { t: Dictionary }) {
  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState<ListenPhase>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  function listen() {
    if (phase === "listening") return;
    setPhase("listening");
    setPlaying(false);
    timerRef.current = window.setTimeout(() => {
      setPhase("found");
      setPlaying(true);
    }, 2600);
  }

  const listening = phase === "listening";

  const features = [
    { icon: Headphones, title: t.apk.featureStreamTitle, body: t.apk.featureStreamBody, color: "bg-violet2" },
    { icon: AudioLines, title: t.apk.featureListenTitle, body: t.apk.featureListenBody, color: "bg-coral" },
    { icon: Radio, title: t.apk.featureFoundTitle, body: t.apk.featureFoundBody, color: "bg-amber2" },
  ];

  return (
    <section id="apk" className="relative scroll-mt-20 overflow-hidden bg-ink text-white" aria-labelledby="apk-title">
      {/* tovush halqalari */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-52 top-1/3 h-[480px] w-[480px] rounded-full border border-white/10" />
        <div className="absolute -left-32 top-1/3 mt-20 h-[300px] w-[300px] rounded-full border border-dashed border-coral/30" />
        <div className="absolute -right-40 -top-40 h-[440px] w-[440px] rounded-full border border-white/10" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow dark>{t.apk.eyebrow}</Eyebrow>
            <span className="inline-flex min-touch items-center rounded-full bg-amber2 px-3.5 text-xs font-black uppercase tracking-wider text-ink">
              {t.apk.badge}
            </span>
          </div>
          <h2 id="apk-title" className="display mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[42px]">
            {t.apk.title}
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/70">{t.apk.subtitle}</p>

          <ul className="mt-9 space-y-5">
            {features.map((f) => (
              <li key={f.title} className="flex gap-4">
                <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-card", f.color)}>
                  <f.icon className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold">{f.title}</h3>
                  <p className="mt-0.5 max-w-md leading-relaxed text-white/65">{f.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-9 max-w-lg rounded-3xl bg-white/5 px-5 py-4 text-[15px] font-semibold leading-relaxed text-white/75 ring-1 ring-white/10">
            {t.apk.note}
          </p>
          <a
            href={BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-touch mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 font-bold text-ink transition hover:bg-amber2 active:scale-95"
          >
            <Send className="h-4 w-4" aria-hidden />
            {t.apk.cta}
          </a>
        </div>

        {/* Telefon: player ekrani */}
        <div className="relative mx-auto w-full max-w-[340px] lg:rotate-2 lg:transition-transform lg:duration-500 lg:hover:rotate-0">
          <PhoneFrame screenClassName="bg-inkdeep">
            <div className="flex h-full flex-col bg-gradient-to-b from-ink to-inkdeep px-5 pb-5 pt-11 text-white">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white/50">
                  Kuyim · APK
                </p>
                <span className="rounded-full bg-amber2 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-ink">
                  {t.apk.badge}
                </span>
              </div>

              <p className="mt-4 text-center text-sm font-bold text-white/60" aria-live="polite">
                {playing ? t.apk.playerNow : phase === "found" ? t.apk.playerNow : t.apk.playerPaused}
              </p>

              {/* Vinil + tinglash halqalari */}
              <div className="relative mx-auto mt-4 h-40 w-40">
                {listening && (
                  <>
                    <span className="pulse-ring absolute inset-0 rounded-full border-2 border-coral" aria-hidden />
                    <span className="pulse-ring absolute inset-0 rounded-full border-2 border-amber2" style={{ animationDelay: "0.6s" }} aria-hidden />
                    <span className="pulse-ring absolute inset-0 rounded-full border-2 border-violet2" style={{ animationDelay: "1.2s" }} aria-hidden />
                  </>
                )}
                <Vinyl className="absolute inset-0" spinning={playing || listening} />
              </div>

              <div className="mt-5 text-center">
                <p className="truncate text-lg font-extrabold">{t.apk.trackTitle}</p>
                <p className="text-sm font-semibold text-white/55">{t.apk.trackArtist}</p>
              </div>

              <div className="mt-4 flex justify-center">
                <Waveform bars={22} playing={playing} barClassName="bg-coral" />
              </div>

              {/* progress */}
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/15" aria-hidden>
                <div
                  className={cn(
                    "h-full rounded-full bg-gradient-to-r from-violet2 via-coral to-amber2",
                    playing ? "w-2/3 transition-[width] duration-[4000ms] ease-linear" : "w-1/4 transition-[width] duration-500"
                  )}
                />
              </div>
              <div className="mt-1.5 flex justify-between text-[11px] font-bold text-white/45" aria-hidden>
                <span>0:42</span>
                <span>3:18</span>
              </div>

              <div className="mt-3 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? t.apk.pause : t.apk.play}
                  className="min-touch flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet2 to-coral text-white shadow-glow transition hover:brightness-110 active:scale-90"
                >
                  {playing ? (
                    <Pause className="h-6 w-6 fill-current" aria-hidden />
                  ) : (
                    <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden />
                  )}
                </button>
              </div>

              <div aria-live="polite">
                {phase === "found" ? (
                  <p className="toast-in mt-4 flex items-center gap-2.5 rounded-2xl bg-white/10 px-4 py-3 text-sm font-bold ring-1 ring-white/15">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-amber2" aria-hidden />
                    <span>
                      {t.apk.listeningDone}: {t.apk.foundBody}
                    </span>
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={listen}
                    disabled={listening}
                    className={cn(
                      "min-touch mt-4 w-full rounded-full px-5 font-bold transition active:scale-95",
                      listening
                        ? "cursor-wait bg-coral/25 text-coral ring-1 ring-coral/50"
                        : "bg-white text-ink hover:bg-amber2"
                    )}
                  >
                    <span className="inline-flex items-center justify-center gap-2">
                      <AudioLines className="h-5 w-5" aria-hidden />
                      {listening ? t.apk.listening : t.apk.listenButton}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </PhoneFrame>
        </div>
      </div>
    </section>
  );
}
