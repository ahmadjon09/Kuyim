"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Download, Link2, Music2, Circle } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/uz";
import { PhoneFrame } from "@/components/ui/Phone";
import { Waveform } from "@/components/visuals/Waveform";
import { Eyebrow } from "./SectionHead";
import { cn } from "@/lib/utils";

// Qadam ekranlari: telefon ichidagi real chat elementlari (foto + UI).
function StepScreen({ index, t }: { index: number; t: Dictionary }) {
  if (index === 0) {
    return (
      <div className="flex h-full flex-col bg-white px-4 pb-4 pt-12">
        <div className="flex justify-end">
          <p className="max-w-[85%] truncate rounded-xl rounded-br-md bg-accent px-3 py-2 text-[12.5px] font-medium text-white">
            instagram.com/reel/…
          </p>
        </div>
        <div className="mt-4 rounded-xl border border-line p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/mountain.jpg" alt="" className="h-28 w-full rounded-lg object-cover" loading="lazy" />
          <p className="mt-2.5 flex items-center gap-1.5 text-[13px] font-semibold text-ink">
            <Download className="h-3.5 w-3.5 text-muted" aria-hidden />
            {t.demo.resultVideo}
            <span className="font-medium text-muted">· 0:30</span>
          </p>
        </div>
        <div className="mt-auto flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-[12px] text-muted">
          <span className="flex-1 truncate">{t.hero.phoneGreeting}</span>
          <Link2 className="h-3.5 w-3.5" aria-hidden />
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="flex h-full flex-col bg-white px-4 pb-4 pt-12">
        <p className="text-[13px] font-semibold text-muted">{t.demo.paste}</p>
        <div className="mt-3 space-y-2.5">
          <div className="flex items-center justify-between rounded-xl border border-line px-3.5 py-3">
            <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-ink">
              <Download className="h-4 w-4 text-muted" aria-hidden />
              {t.demo.downloadDemo.replace(/ \(.*\)/, "")}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl border-2 border-accent bg-accent/5 px-3.5 py-3">
            <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-ink">
              <Music2 className="h-4 w-4 text-accent" aria-hidden />
              {t.demo.musicButton}
            </span>
            <Waveform bars={8} barClassName="bg-accent" />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-line px-3.5 py-3">
            <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-ink">
              <Circle className="h-4 w-4 text-muted" aria-hidden />
              {t.circle.circle}
            </span>
          </div>
        </div>
        <div className="mt-auto flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/concert.jpg" alt="" className="h-9 w-9 rounded-md object-cover" loading="lazy" />
          <div className="min-w-0">
            <p className="truncate text-[12.5px] font-semibold text-ink">{t.music.trackTitle}</p>
            <p className="truncate text-[11px] text-muted">{t.music.trackArtist}</p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col items-center bg-white px-4 pb-4 pt-14">
      <div className="h-44 w-44 overflow-hidden rounded-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/creator.jpg" alt="" className="h-full w-full object-cover" loading="lazy" />
      </div>
      <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
        <Check className="h-4 w-4 text-accent" aria-hidden />
        {t.demo.resultVideo}
      </p>
      <p className="mt-1.5 max-w-[220px] text-center text-[12.5px] leading-5 text-muted">{t.circle.ready}</p>
    </div>
  );
}

// "Qanday ishlaydi": native scroll + sticky telefon.
// GSAP/Lenis yo'q — IntersectionObserver qadamni almashtiradi. Scroll o'g'irlanmaydi.
export function HowItWorks({ t }: { t: Dictionary }) {
  const [active, setActive] = useState(0);
  const stepsRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = stepsRef.current;
    if (!root) return;
    const items = root.querySelectorAll<HTMLElement>("[data-step]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="how" className="scroll-mt-16 bg-surface" aria-labelledby="how-title">
      <div className="mx-auto max-w-6xl px-4 py-16 lg:py-24 sm:px-6">
        <div className="max-w-xl">
          <Eyebrow>{t.how.eyebrow}</Eyebrow>
          <h2 id="how-title" className="display mt-3 text-4xl leading-[1.1] text-ink">
            {t.how.title}
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted">{t.how.subtitle}</p>
        </div>

        <div className="mt-8 grid gap-16 lg:grid-cols-2">
          {/* Progress rels: faol qadamga qarab to'ladi (desktop) */}
          <div className="relative">
            <div className="absolute bottom-0 left-0 top-0 hidden w-px bg-line lg:block" aria-hidden />
            <div
              className="absolute left-0 top-0 hidden w-[3px] -translate-x-px rounded-full bg-accent transition-all duration-500 lg:block"
              style={{ height: `${((active + 1) / 3) * 100}%` }}
              aria-hidden
            />
          <ol ref={stepsRef} className="relative">
            {t.how.steps.map((step, i) => (
              <li
                key={step.title}
                data-step={i}
                className="flex flex-col justify-center py-10 lg:min-h-[68vh] lg:py-0"
                aria-current={active === i ? "step" : undefined}
              >
                <div className={cn("transition-opacity duration-500 lg:pl-10", active === i ? "opacity-100" : "lg:opacity-35")}>
                  <p className={cn("text-sm font-bold tabular-nums", active === i ? "text-accent" : "text-muted")}>
                    0{i + 1}
                  </p>
                  <h3 className="mt-2 text-[28px] font-bold tracking-tight text-ink">{step.title}</h3>
                  <p className="mt-3 max-w-[440px] text-lg leading-8 text-muted">{step.body}</p>

                  {/* Mobil: har qadamda o'z ekrani */}
                  <div className="relative mt-8 h-[340px] overflow-hidden rounded-2xl border border-line bg-white shadow-card lg:hidden" aria-hidden>
                    <div className="absolute inset-0">
                      <StepScreen index={i} t={t} />
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          </div>

          {/* Desktop: sticky telefon, ekranlar almashadi */}
          <div className="relative hidden lg:block">
            <div className="sticky top-24 flex justify-center">
              <PhoneFrame>
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className={cn(
                      "absolute inset-0 transition-opacity duration-500",
                      active === i ? "opacity-100" : "pointer-events-none opacity-0"
                    )}
                    aria-hidden={active !== i}
                  >
                    <StepScreen index={i} t={t} />
                  </div>
                ))}
              </PhoneFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
