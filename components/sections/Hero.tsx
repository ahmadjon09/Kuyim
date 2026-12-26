"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  Check,
  Circle,
  Images,
  Link2,
  Music2,
  Play,
  Send,
  Sparkles,
} from "lucide-react";
import { BOT_URL, type Locale } from "@/lib/config/site";
import type { Dictionary } from "@/lib/i18n/uz";
import { PhoneFrame } from "@/components/ui/Phone";
import { Magnetic } from "@/components/ui/Magnetic";
import { SceneArt } from "@/components/visuals/SceneArt";
import { Vinyl, Waveform } from "@/components/visuals/Vinyl";
import { prefersReducedMotion } from "@/lib/utils";

export function Hero({ t }: { lang: Locale; t: Dictionary }) {
  const sectionRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const morphRef = useRef<HTMLDivElement>(null);
  const musicCardRef = useRef<HTMLDivElement>(null);
  const chipMusicRef = useRef<HTMLDivElement>(null);
  const chipCircleRef = useRef<HTMLDivElement>(null);

  // Scroll bilan: video to'rtburchak -> doira, telefon buriladi, musiqa kartasi chiqadi
  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
      tl.fromTo(
        phoneRef.current,
        { rotateY: -16, rotateX: 6, y: 0 },
        { rotateY: 7, rotateX: -3, y: -34, ease: "none" },
        0
      )
        .fromTo(
          morphRef.current,
          { borderRadius: "22px", width: "100%", aspectRatio: "16 / 9" },
          { borderRadius: "999px", width: "68%", aspectRatio: "1 / 1", ease: "none" },
          0
        )
        .fromTo(
          musicCardRef.current,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, ease: "none" },
          0.25
        )
        .fromTo(
          chipMusicRef.current,
          { y: 30, rotate: -4 },
          { y: -22, rotate: 2, ease: "none" },
          0
        )
        .fromTo(
          chipCircleRef.current,
          { y: -16, rotate: 5 },
          { y: 26, rotate: -3, ease: "none" },
          0
        );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Sichqoncha tilt (faqat mouse, reduced-motion'da o'chirilgan)
  function onTilt(e: React.PointerEvent) {
    const el = tiltRef.current;
    if (!el || e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
  }
  function resetTilt() {
    if (tiltRef.current) tiltRef.current.style.transform = "";
  }

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-inkdeep text-white"
      aria-label="Kuyim"
    >
      {/* Strukturali fon: tovush halqalari va nuqtali setka (ma'nisiz gradient dog'lar yo'q) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full border border-white/10" />
        <div className="absolute -right-16 -top-16 h-[380px] w-[380px] rounded-full border border-white/10" />
        <div className="absolute -bottom-64 -left-40 h-[520px] w-[520px] rounded-full border border-violet2/30" />
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: "radial-gradient(rgba(243,244,255,.9) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage: "linear-gradient(to bottom, black, transparent 70%)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent 70%)",
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-20 pt-[108px] sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:pb-28 lg:pt-[132px]">
        {/* Matn qismi */}
        <div>
          <p className="inline-flex min-touch items-center gap-2 rounded-full bg-white/10 px-4 text-[13px] font-bold text-ice ring-1 ring-white/20">
            <Sparkles className="h-4 w-4 text-amber2" aria-hidden />
            {t.hero.badge}
          </p>

          <h1 className="display mt-6 text-[30px] font-extrabold leading-[1.12] sm:text-[42px] lg:text-[46px]">
            <span className="block">{t.hero.titleLines[0]}</span>
            <span className="block bg-gradient-to-r from-violet2 via-coral to-amber2 bg-clip-text text-transparent">
              {t.hero.titleLines[1]}
            </span>
            <span className="block">{t.hero.titleLines[2]}</span>
          </h1>

          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/75 sm:text-lg">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Magnetic>
              <a
                href={BOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-touch inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-violet2 to-coral px-7 text-base font-extrabold text-white shadow-glow transition hover:brightness-110 active:scale-95"
              >
                <Send className="h-5 w-5" aria-hidden />
                {t.hero.ctaPrimary}
              </a>
            </Magnetic>
            <a
              href="#demo"
              className="min-touch inline-flex items-center gap-2 rounded-full bg-white/10 px-6 text-base font-bold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20 active:scale-95"
            >
              <Play className="h-4 w-4" aria-hidden />
              {t.hero.ctaSecondary}
            </a>
          </div>

          <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white/55">
            <Check className="h-4 w-4 text-amber2" aria-hidden />
            {t.hero.note}
          </p>

          <ul className="mt-10 flex flex-wrap gap-2" aria-label={t.hero.kinds.join(", ")}>
            {t.hero.kinds.map((k, i) => {
              const icons = [Play, Images, Images, Music2, Circle];
              const Icon = icons[i] ?? Sparkles;
              return (
                <li
                  key={k}
                  className="inline-flex min-touch items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm font-bold text-white/85"
                >
                  <Icon className="h-4 w-4 text-amber2" aria-hidden />
                  {k}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Telefon sahnasi */}
        <div
          className="relative mx-auto w-full max-w-[420px]"
          style={{ perspective: "1100px" }}
          onPointerMove={onTilt}
          onPointerLeave={resetTilt}
        >
          {/* tovush to'lqini halqalari */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden>
            <div className="h-[430px] w-[430px] rounded-full border border-dashed border-white/15" />
          </div>
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden>
            <div className="h-[540px] w-[540px] rounded-full border border-white/8" />
          </div>

          <div
            ref={tiltRef}
            style={{ transformStyle: "preserve-3d", transition: "transform .3s ease-out" }}
            className="relative flex justify-center"
          >
            <div ref={phoneRef} style={{ transformStyle: "preserve-3d" }}>
              <PhoneFrame>
                <div className="flex h-full flex-col bg-ice px-4 pb-4 pt-11 text-ink">
                  {/* chat sarlavhasi */}
                  <div className="flex items-center gap-2.5">
                    <Vinyl className="h-9 w-9 shrink-0" spinning={false} label="K" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold leading-tight">Kuyim</p>
                      <p className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
                        @KuyimUZbot
                      </p>
                    </div>
                    <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-[10px] font-extrabold text-ice">
                      <Link2 className="h-3 w-3" aria-hidden />
                      {t.common.demoBadge.split("·")[0].trim()}
                    </span>
                  </div>

                  {/* foydalanuvchi xabari */}
                  <div className="mt-4 flex justify-end">
                    <p className="max-w-[80%] truncate rounded-2xl rounded-br-md bg-violet2 px-3.5 py-2 text-[12.5px] font-semibold text-white">
                      instagram.com/reel/…
                    </p>
                  </div>

                  {/* Morfing video: to'rtburchak -> doira */}
                  <div className="mt-4 flex flex-1 flex-col items-center justify-center gap-3">
                    <div
                      ref={morphRef}
                      className="relative aspect-video w-full overflow-hidden bg-ink shadow-card will-change-transform"
                      style={{ borderRadius: "22px" }}
                    >
                      <div className="animate-drift absolute inset-0">
                        <SceneArt scene="concert" />
                      </div>
                      <span
                        className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink shadow-card"
                        aria-hidden
                      >
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                      <span className="absolute bottom-2 right-2.5 rounded-md bg-inkdeep/80 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        0:30
                      </span>
                      <span
                        className="absolute bottom-2.5 left-3 right-14 h-1.5 overflow-hidden rounded-full bg-white/35"
                        aria-hidden
                      >
                        <span className="block h-full w-2/5 rounded-full bg-coral" />
                      </span>
                    </div>

                    {/* Topilgan musiqa kartasi */}
                    <div
                      ref={musicCardRef}
                      className="flex w-full items-center gap-3 rounded-3xl bg-white p-3 shadow-card ring-1 ring-ink/5"
                    >
                      <Vinyl className="h-11 w-11 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-coral">
                          {t.hero.phoneMusicFound}
                        </p>
                        <p className="truncate text-[13px] font-extrabold leading-tight">
                          {t.music.trackTitle}
                        </p>
                        <p className="truncate text-[11px] font-semibold text-muted">
                          {t.hero.phoneSampleTrack}
                        </p>
                      </div>
                      <Waveform bars={9} playing className="shrink-0" barClassName="bg-coral" />
                    </div>
                  </div>

                  {/* input maketi */}
                  <div className="mt-4 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[12px] font-semibold text-muted shadow-sm ring-1 ring-ink/5">
                    <span className="truncate flex-1">{t.hero.phoneGreeting}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet2 to-coral text-white" aria-hidden>
                      <Send className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </PhoneFrame>
            </div>
          </div>

          {/* Suzuvchi kartochkalar (parallax) */}
          <div
            ref={chipMusicRef}
            className="absolute -left-4 top-16 hidden w-44 -rotate-3 rounded-3xl bg-white p-3 text-ink shadow-card sm:block lg:-left-10"
            aria-hidden
          >
            <p className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-violet2">
              <Music2 className="h-3.5 w-3.5" /> {t.hero.phoneMusicFound}
            </p>
            <p className="mt-1 truncate text-[13px] font-extrabold">{t.music.trackTitle}</p>
            <Waveform bars={11} playing className="mt-1.5" />
          </div>
          <div
            ref={chipCircleRef}
            className="absolute -right-3 bottom-24 hidden rotate-3 items-center gap-2.5 rounded-full bg-ink px-4 py-2.5 text-white shadow-card ring-1 ring-white/20 sm:flex lg:-right-8"
            aria-hidden
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-amber2 to-coral">
              <Circle className="h-4 w-4 fill-current" />
            </span>
            <span className="text-[12px] font-extrabold leading-tight">
              {t.circle.circle}
              <span className="block text-[10px] font-bold text-white/60">16:9 → 1:1</span>
            </span>
          </div>
        </div>
      </div>

      <a
        href="#demo"
        className="relative mx-auto mb-8 hidden min-touch w-fit items-center gap-2 text-sm font-bold text-white/60 transition hover:text-white lg:inline-flex"
      >
        {t.hero.scrollHint}
        <ArrowDown className="h-4 w-4 motion-safe:animate-bounce" aria-hidden />
      </a>
    </section>
  );
}
