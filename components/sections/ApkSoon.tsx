"use client";

import { useEffect, useRef, useState } from "react";
import { AudioLines, Check, Headphones, Pause, Play, Radio, Send } from "lucide-react";
import { BOT_URL } from "@/lib/config/site";
import type { Dictionary } from "@/lib/i18n/uz";
import { Waveform } from "@/components/visuals/Waveform";
import { Eyebrow } from "./SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type ListenPhase = "idle" | "listening" | "found";

// APK bo'limi: qorong'i fon + bitta real foto. Yuklab olish tugmasi yo'q — faqat kuzatish CTA.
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
    }, 2400);
  }

  const listening = phase === "listening";

  const features = [
    { icon: Headphones, title: t.apk.featureStreamTitle, body: t.apk.featureStreamBody },
    { icon: AudioLines, title: t.apk.featureListenTitle, body: t.apk.featureListenBody },
    { icon: Radio, title: t.apk.featureFoundTitle, body: t.apk.featureFoundBody },
  ];

  return (
    <section id="apk" className="scroll-mt-16 bg-inkdeep text-white" aria-labelledby="apk-title">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-16 lg:py-24 sm:px-6 lg:grid-cols-2">
        <div>
          <div className="flex items-center gap-3">
            <span className="rounded-md bg-amber2 px-2.5 py-1 text-xs font-bold text-ink">{t.apk.badge}</span>
            <Eyebrow dark>{t.apk.eyebrow}</Eyebrow>
          </div>
          <h2 id="apk-title" className="display mt-5 text-4xl leading-[1.1]">
            {t.apk.title}
          </h2>
          <p className="mt-4 max-w-[480px] text-lg leading-8 text-white/65">{t.apk.subtitle}</p>

          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {features.map((f) => (
              <li key={f.title} className="flex gap-4 py-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white">
                  <f.icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{f.title}</h3>
                  <p className="mt-1 max-w-[420px] leading-6 text-white/60">{f.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-[480px] leading-7 text-white/55">{t.apk.note}</p>
          <a
            href={BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-touch mt-6 inline-flex items-center gap-2 rounded-[10px] bg-white px-5 font-semibold text-ink transition hover:bg-white/90 active:scale-[0.98]"
          >
            <Send className="h-4 w-4" aria-hidden />
            {t.apk.cta}
          </a>
        </div>

        {/* Foto + tinglash bloki */}
        <Reveal delay={120}><div className="relative overflow-hidden rounded-2xl border border-white/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/cafe-listen.jpg"
            alt={t.apk.featureListenTitle}
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/35 to-transparent px-5 pb-5 pt-16" aria-live="polite">
            {phase === "found" ? (
              <div className="toast-in flex items-center gap-3 rounded-xl bg-white p-3 text-ink shadow-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/concert.jpg" alt="" className="h-11 w-11 shrink-0 rounded-lg object-cover" loading="lazy" />
                <div className="min-w-0 flex-1">
                  <p className="inline-flex max-w-full items-center gap-1.5 text-[11px] font-bold text-accent">
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    <span className="truncate">{t.apk.listeningDone}</span>
                  </p>
                  <p className="truncate text-[15px] font-semibold leading-tight">{t.apk.trackTitle}</p>
                  <p className="truncate text-[13px] text-muted">{t.apk.trackArtist}</p>
                </div>
                {playing && <Waveform bars={10} playing barClassName="bg-accent" className="hidden shrink-0 sm:flex" />}
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? t.apk.pause : t.apk.play}
                  className="min-touch flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white transition hover:bg-black active:scale-95"
                >
                  {playing ? (
                    <Pause className="h-4 w-4 fill-current" aria-hidden />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden />
                  )}
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={listen}
                  disabled={listening}
                  className={cn(
                    "min-touch inline-flex items-center gap-2 rounded-[10px] bg-white px-5 font-semibold text-ink transition active:scale-[0.98]",
                    listening ? "cursor-wait opacity-80" : "hover:bg-white/90"
                  )}
                >
                  <AudioLines className="h-4 w-4" aria-hidden />
                  {listening ? t.apk.listening : t.apk.listenButton}
                </button>
                <span className="hidden sm:block"><Waveform bars={14} playing={listening} barClassName="bg-white" /></span>
              </div>
            )}
          </div>
        </div></Reveal>
      </div>
    </section>
  );
}
