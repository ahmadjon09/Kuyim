"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, Music2, Play, Send } from "lucide-react";
import { BOT_URL, type Locale } from "@/lib/config/site";
import type { Dictionary } from "@/lib/i18n/uz";
import { PhoneFrame } from "@/components/ui/Phone";
import { LogoMark } from "@/components/brand/Logo";
import { prefersReducedMotion } from "@/lib/utils";

// Hero: real foto + Telegram chat UI kartasi.
// Effektlar (did bilan): sichqoncha tilt (rAF lerp, 5° gacha), ekran sheen,
// sekin parallax, bir martalik kirish animatsiyalari. Touch/reduced-motion: o'chiq.
export function Hero({ lang: _lang, t }: { lang: Locale; t: Dictionary }) {
  const tiltRef = useRef<HTMLDivElement>(null);
  const paraRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  // Tilt loop (lerp) + scroll parallax (bitta rAF)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    const loop = () => {
      current.current.x += (target.current.x - current.current.x) * 0.08;
      current.current.y += (target.current.y - current.current.y) * 0.08;
      const el = tiltRef.current;
      if (el) {
        el.style.transform = `rotateY(${current.current.x.toFixed(2)}deg) rotateX(${current.current.y.toFixed(2)}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onScroll = () => {
      const el = paraRef.current;
      if (!el) return;
      const y = Math.min(window.scrollY, 700) * -0.035;
      el.style.transform = `translateY(${y.toFixed(1)}px)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    target.current = { x: (px - 0.5) * 10, y: -(py - 0.5) * 7 };
    const sheen = sheenRef.current;
    if (sheen) {
      sheen.style.opacity = "1";
      sheen.style.background = `radial-gradient(260px circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,.18), transparent 70%)`;
    }
  }

  function onPointerLeave() {
    target.current = { x: 0, y: 0 };
    if (sheenRef.current) sheenRef.current.style.opacity = "0";
  }

  return (
    <section className="bg-white" aria-label="Kuyim">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pt-40">
        <div>
          <h1 className="display animate-rise text-[42px] leading-[1.05] text-ink sm:text-6xl">
            <span className="block">{t.hero.titleLines[0]}</span>
            <span className="block text-[#75808D]">{t.hero.titleLines[1]}</span>
            <span className="block text-[#75808D]">{t.hero.titleLines[2]}</span>
          </h1>

          <p className="animate-rise mt-6 max-w-[480px] text-lg leading-8 text-muted" style={{ animationDelay: "90ms" }}>
            {t.hero.subtitle}
          </p>

          <div className="animate-rise mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "180ms" }}>
            <a
              href={BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-touch inline-flex items-center gap-2 rounded-[10px] bg-ink px-6 text-base font-semibold text-white transition hover:bg-black active:scale-[0.98]"
            >
              <Send className="h-4 w-4" aria-hidden />
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#demo"
              className="min-touch inline-flex items-center gap-2 rounded-[10px] border border-line bg-white px-5 text-base font-semibold text-ink transition hover:border-ink/30 active:scale-[0.98]"
            >
              {t.hero.ctaSecondary}
              <ArrowDown className="h-4 w-4 text-muted" aria-hidden />
            </a>
          </div>

          <p className="animate-rise mt-5 text-[15px] text-muted" style={{ animationDelay: "260ms" }}>
            {t.hero.note}
          </p>

          <ul
            className="animate-rise mt-10 flex flex-wrap gap-x-5 gap-y-2"
            style={{ animationDelay: "340ms" }}
            aria-label={t.hero.kinds.join(", ")}
          >
            {t.hero.kinds.map((k) => (
              <li key={k} className="text-[15px] font-medium text-ink/70">
                {k}
              </li>
            ))}
          </ul>
        </div>

        {/* Telefon sahnasi: parallax (tashqi) + tilt (ichki) */}
        <div
          className="flex justify-center lg:justify-end"
          style={{ perspective: "1100px" }}
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
        >
          <div ref={paraRef} className="will-change-transform">
            <div ref={tiltRef} className="tilt-smooth animate-rise" style={{ animationDelay: "150ms" }}>
              <PhoneFrame>
                <div className="absolute inset-0 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/hero-video.jpg"
                    alt={t.hero.subtitle}
                    width={1080}
                    height={1920}
                    fetchPriority="high"
                    decoding="async"
                    className="animate-photo h-full w-full object-cover"
                  />
                </div>
                {/* Sichqoncha yorug'ligi */}
                <div ref={sheenRef} className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300" aria-hidden />
                <span
                  className="absolute left-1/2 top-[36%] z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-card"
                  aria-hidden
                >
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>

                {/* Telegram uslubidagi pastki karta */}
                <div className="absolute inset-x-3 bottom-3 z-20 rounded-2xl bg-[#17212B] p-3 text-white shadow-card ring-1 ring-white/10">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#242F3D] text-white">
                      <LogoMark className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold leading-tight">Kuyim</p>
                      <p className="truncate text-xs text-white/50">@KuyimUZbot</p>
                    </div>
                    <span className="ml-auto rounded-md bg-[#242F3D] px-2 py-1 text-[11px] font-semibold text-white/70">
                      {t.common.demoBadge.split("·")[0].trim()}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-end">
                    <p className="max-w-[85%] truncate rounded-[14px] rounded-br-md bg-[#2B5278] px-3 py-2 text-[12.5px] font-medium text-white">
                      instagram.com/reel/…
                    </p>
                  </div>

                  <div className="mt-3 flex items-center gap-2.5 border-t border-white/10 pt-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/concert.jpg" alt="" className="h-10 w-10 shrink-0 rounded-lg object-cover" loading="lazy" />
                    <div className="min-w-0 flex-1">
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#7AB3E8]">
                        <Music2 className="h-3.5 w-3.5" aria-hidden />
                        {t.hero.phoneMusicFound}
                      </p>
                      <p className="truncate text-[13px] font-bold leading-tight">{t.music.trackTitle}</p>
                      <p className="truncate text-[11.5px] text-white/50">{t.hero.phoneSampleTrack}</p>
                    </div>
                  </div>
                </div>
              </PhoneFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
