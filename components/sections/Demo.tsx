"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  Info,
  Music2,
  Play,
  RotateCcw,
  Send,
} from "lucide-react";
import { BOT_URL, type Locale } from "@/lib/config/site";
import { NETWORKS, findNetworkByUrl, type Network } from "@/lib/config/networks";
import type { Dictionary } from "@/lib/i18n/uz";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { LogoMark } from "@/components/brand/Logo";
import { Eyebrow } from "./SectionHead";
import { cn } from "@/lib/utils";

type Msg = {
  id: number;
  role: "user" | "bot";
  text?: string;
  kind?: "video" | "photo" | "carousel";
  network?: Network;
  images?: string[];
  musicFound?: boolean;
};

// Namuna kontent — generatsiya qilingan fotosuratlar (public/images/)
const SAMPLES: Array<{ networkId: string; url: string; image: string }> = [
  { networkId: "instagram", url: "https://www.instagram.com/reel/kuyim-demo/", image: "/images/concert.jpg" },
  { networkId: "tiktok", url: "https://www.tiktok.com/@kuyim/video/7300000000000000000", image: "/images/city-night.jpg" },
  { networkId: "youtube", url: "https://www.youtube.com/watch?v=kuyimdemo", image: "/images/mountain.jpg" },
];

let nextId = 2;

export function Demo({ t }: { lang: Locale; t: Dictionary }) {
  const [messages, setMessages] = useState<Msg[]>([{ id: 1, role: "bot", text: t.demo.greeting }]);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [slide, setSlide] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const hasUserSent = messages.some((m) => m.role === "user");

  useEffect(() => {
    const el = chatRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading]);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    },
    []
  );

  function showToast(text: string) {
    setToast(text);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }

  function submit(raw: string) {
    const url = raw.trim();
    if (loading) return;
    if (!url) {
      setError(t.demo.errorEmpty);
      return;
    }
    const network = findNetworkByUrl(url);
    if (!network) {
      setError(t.demo.errorInvalid);
      return;
    }
    setError(null);
    setSlide(0);
    setMessages((prev) => [...prev, { id: nextId++, role: "user", text: url }]);
    setInput("");
    setLoading(true);

    timerRef.current = window.setTimeout(() => {
      const sample = SAMPLES.find((s) => s.networkId === network.id);
      let kind: Msg["kind"] = "video";
      let images: string[] = [sample?.image ?? "/images/concert.jpg"];
      if (network.formats.includes("carousel")) {
        kind = "carousel";
        images = ["/images/mountain.jpg", "/images/city-night.jpg", "/images/concert.jpg"];
      } else if (!network.formats.includes("video")) {
        kind = "photo";
      }
      setMessages((prev) => [...prev, { id: nextId++, role: "bot", kind, network, images }]);
      setLoading(false);
    }, 1250);
  }

  function reset() {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setMessages([{ id: 1, role: "bot", text: t.demo.greeting }]);
    setInput("");
    setError(null);
    setLoading(false);
    setSlide(0);
    setToast(null);
  }

  function markMusic(id: number) {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, musicFound: true } : m)));
  }

  return (
    <section id="demo" className="scroll-mt-16 bg-surface" aria-labelledby="demo-title">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Eyebrow>{t.demo.eyebrow}</Eyebrow>
          <h2 id="demo-title" className="display mt-3 text-4xl leading-[1.1] text-ink">
            {t.demo.title}
          </h2>
          <p className="mt-4 max-w-[460px] text-lg leading-8 text-muted">{t.demo.subtitle}</p>

          <form
            className="mt-8"
            onSubmit={(e) => {
              e.preventDefault();
              submit(input);
            }}
          >
            <label htmlFor="demo-link" className="text-[15px] font-semibold text-ink">
              {t.demo.inputLabel}
            </label>
            <div
              className={cn(
                "mt-2 flex h-12 items-center gap-2 rounded-[10px] border bg-white pl-4 pr-1.5 transition",
                error ? "border-coral" : "border-line focus-within:border-ink/40"
              )}
            >
              <input
                id="demo-link"
                type="text"
                inputMode="url"
                autoComplete="off"
                spellCheck={false}
                value={input}
                disabled={loading}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (error) setError(null);
                }}
                placeholder={t.demo.inputPlaceholder}
                aria-invalid={error ? "true" : undefined}
                aria-describedby={error ? "demo-error" : undefined}
                className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted/80 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-semibold text-white transition hover:bg-black active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden />
                {t.demo.send}
              </button>
            </div>

            {error && (
              <p id="demo-error" role="alert" className="mt-3 flex items-start gap-2 rounded-[10px] border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                {error}
              </p>
            )}

            <p className="mt-6 text-sm font-medium text-muted">{t.demo.paste}</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {SAMPLES.map((s) => {
                const net = NETWORKS.find((n) => n.id === s.networkId);
                if (!net) return null;
                return (
                  <button
                    key={s.networkId}
                    type="button"
                    disabled={loading}
                    onClick={() => {
                      setInput(s.url);
                      submit(s.url);
                    }}
                    className="min-touch inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3.5 text-sm font-semibold text-ink transition hover:border-ink/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <BrandIcon id={net.id} className="h-4 w-4" />
                    {net.name}
                  </button>
                );
              })}
            </div>
          </form>

          {!hasUserSent && !loading && (
            <p className="mt-6 flex max-w-[440px] items-start gap-2.5 text-[15px] leading-6 text-muted">
              <Info className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
              {t.demo.emptyHint}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={reset}
              className="min-touch inline-flex items-center gap-2 rounded-[10px] border border-line bg-white px-4 text-sm font-semibold text-ink transition hover:border-ink/30 active:scale-[0.98]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              {t.demo.reset}
            </button>
            <a
              href={BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-touch inline-flex items-center gap-2 rounded-[10px] bg-ink px-4 text-sm font-semibold text-white transition hover:bg-black active:scale-[0.98]"
            >
              <Send className="h-4 w-4" aria-hidden />
              {t.demo.openRealBot}
            </a>
          </div>
        </div>

        {/* Telegram chat oynasi */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                <LogoMark className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[15px] font-bold leading-tight text-ink">Kuyim</p>
                <p className="text-xs text-muted">@KuyimUZbot</p>
              </div>
              <span className="ml-auto rounded-md bg-amber2/20 px-2 py-1 text-[11px] font-bold text-[#8A5A00]">
                {t.common.demoBadge}
              </span>
            </div>

            <div
              ref={chatRef}
              className="h-[440px] space-y-3 overflow-y-auto bg-surface px-4 py-5"
              aria-live="polite"
            >
              {messages.map((m) => {
                if (m.role === "user") {
                  return (
                    <div key={m.id} className="flex justify-end">
                      <p className="max-w-[85%] break-all rounded-xl rounded-br-md bg-accent px-3.5 py-2.5 text-[14.5px] font-medium text-white">
                        {m.text}
                      </p>
                    </div>
                  );
                }
                if (m.text) {
                  return (
                    <div key={m.id} className="flex justify-start">
                      <p className="max-w-[85%] rounded-xl rounded-bl-md border border-line bg-white px-3.5 py-2.5 text-[14.5px] leading-relaxed text-ink">
                        {m.text}
                      </p>
                    </div>
                  );
                }
                const title =
                  m.kind === "carousel" ? t.demo.resultCarousel : m.kind === "photo" ? t.demo.resultPhoto : t.demo.resultVideo;
                const images = m.images ?? ["/images/concert.jpg"];
                const cur = Math.min(slide, images.length - 1);
                return (
                  <div key={m.id} className="flex justify-start">
                    <div className="w-full max-w-[380px] rounded-xl rounded-bl-md border border-line bg-white p-3">
                      <p className="flex items-center gap-2 px-1 pb-2.5 text-sm font-semibold text-ink">
                        {m.network && <BrandIcon id={m.network.id} className="h-4 w-4" />}
                        {title}
                        {m.network && <span className="font-medium text-muted">· {m.network.name}</span>}
                      </p>

                      <div className={cn("relative overflow-hidden rounded-lg bg-ink", m.kind === "video" ? "aspect-video" : "aspect-[4/3]")}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={images[m.kind === "carousel" ? cur : 0]}
                          alt=""
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                        {m.kind === "video" && (
                          <>
                            <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink" aria-hidden>
                              <Play className="ml-0.5 h-5 w-5 fill-current" />
                            </span>
                            <span className="absolute bottom-2 right-2 rounded-md bg-black/60 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                              {t.demo.durationSample}
                            </span>
                          </>
                        )}
                        {m.kind === "carousel" && (
                          <>
                            <button
                              type="button"
                              aria-label={t.demo.prev}
                              onClick={() => setSlide((s) => (s - 1 + images.length) % images.length)}
                              className="min-touch absolute left-2 top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-white active:scale-90"
                            >
                              <ChevronLeft className="h-5 w-5" aria-hidden />
                            </button>
                            <button
                              type="button"
                              aria-label={t.demo.next}
                              onClick={() => setSlide((s) => (s + 1) % images.length)}
                              className="min-touch absolute right-2 top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-white active:scale-90"
                            >
                              <ChevronRight className="h-5 w-5" aria-hidden />
                            </button>
                            <span className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white">
                              <span className="flex gap-1" aria-hidden>
                                {images.map((_, i) => (
                                  <span key={i} className={cn("h-1.5 w-1.5 rounded-full", i === cur ? "bg-white" : "bg-white/40")} />
                                ))}
                              </span>
                              {cur + 1}/{images.length} {t.demo.carouselOf}
                            </span>
                          </>
                        )}
                      </div>

                      <p className="px-1 pt-2.5 text-sm leading-relaxed text-muted">{t.demo.resultBody}</p>

                      {m.musicFound && (
                        <div className="mt-2.5 flex items-center gap-2.5 rounded-lg border border-line bg-surface px-3 py-2.5">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="/images/concert.jpg" alt="" className="h-9 w-9 shrink-0 rounded-md object-cover" loading="lazy" />
                          <div className="min-w-0">
                            <p className="truncate text-[13px] font-semibold text-ink">
                              {t.demo.musicFoundLine} {t.music.trackTitle}
                            </p>
                            <p className="truncate text-[11.5px] text-muted">{t.demo.sampleTrackArtist}</p>
                          </div>
                        </div>
                      )}

                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => showToast(t.demo.toastDemo)}
                          className="min-touch inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 text-[13px] font-semibold text-white transition hover:bg-black active:scale-[0.98]"
                        >
                          <Download className="h-4 w-4" aria-hidden />
                          {t.demo.downloadDemo}
                        </button>
                        {!m.musicFound && m.network?.music && (
                          <button
                            type="button"
                            onClick={() => markMusic(m.id)}
                            className="min-touch inline-flex items-center gap-1.5 rounded-lg border border-line px-3.5 text-[13px] font-semibold text-ink transition hover:border-ink/30 active:scale-[0.98]"
                          >
                            <Music2 className="h-4 w-4" aria-hidden />
                            {t.demo.musicButton}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div className="flex justify-start" aria-label={t.demo.typing}>
                  <p className="inline-flex items-center gap-1.5 rounded-xl rounded-bl-md border border-line bg-white px-4 py-3" aria-hidden>
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="typing-dot h-2 w-2 rounded-full bg-muted" style={{ animationDelay: `${i * 0.16}s` }} />
                    ))}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 border-t border-line bg-white px-4 py-3">
              <span className="min-touch inline-flex min-w-0 flex-1 items-center truncate text-sm text-muted">
                {t.hero.phoneGreeting}…
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-white" aria-hidden>
                <Send className="h-4 w-4" />
              </span>
            </div>
          </div>

          {toast && (
            <div
              role="status"
              className="toast-in absolute -bottom-5 left-1/2 flex w-[92%] max-w-sm -translate-x-1/2 items-center gap-2.5 rounded-[10px] bg-ink px-4 py-3.5 text-sm font-medium text-white shadow-card sm:left-auto sm:right-4 sm:translate-x-0"
            >
              <Info className="h-4 w-4 shrink-0 text-amber2" aria-hidden />
              {toast}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
