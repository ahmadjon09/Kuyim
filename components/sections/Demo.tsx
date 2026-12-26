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
import { SceneArt, type SceneId } from "@/components/visuals/SceneArt";
import { Vinyl } from "@/components/visuals/Vinyl";
import { Eyebrow } from "./SectionHead";
import { cn } from "@/lib/utils";

type Msg = {
  id: number;
  role: "user" | "bot";
  text?: string;
  kind?: "video" | "photo" | "carousel";
  network?: Network;
  scenes?: SceneId[];
  musicFound?: boolean;
};

const SAMPLES: Array<{ networkId: string; url: string; scene: SceneId }> = [
  { networkId: "instagram", url: "https://www.instagram.com/reel/kuyim-demo/", scene: "concert" },
  { networkId: "tiktok", url: "https://www.tiktok.com/@kuyim/video/7300000000000000000", scene: "city" },
  { networkId: "youtube", url: "https://www.youtube.com/watch?v=kuyimdemo", scene: "mountain" },
];

let nextId = 2;

export function Demo({ t }: { lang: Locale; t: Dictionary }) {
  const [messages, setMessages] = useState<Msg[]>([
    { id: 1, role: "bot", text: t.demo.greeting },
  ]);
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
      let scenes: SceneId[] = [sample?.scene ?? "concert"];
      if (network.formats.includes("carousel")) {
        kind = "carousel";
        scenes = ["concert", "mountain", "city"];
      } else if (!network.formats.includes("video")) {
        kind = "photo";
      }
      setMessages((prev) => [
        ...prev,
        { id: nextId++, role: "bot", kind, network, scenes },
      ]);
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
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, musicFound: true } : m))
    );
  }

  return (
    <section id="demo" className="scroll-mt-20 bg-ice" aria-labelledby="demo-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-8 lg:py-28">
        {/* Chap: matn + forma */}
        <div>
          <Eyebrow>{t.demo.eyebrow}</Eyebrow>
          <h2 id="demo-title" className="display mt-4 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
            {t.demo.title}
          </h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">{t.demo.subtitle}</p>

          <form
            className="mt-8"
            onSubmit={(e) => {
              e.preventDefault();
              submit(input);
            }}
          >
            <label htmlFor="demo-link" className="text-sm font-extrabold text-ink">
              {t.demo.inputLabel}
            </label>
            <div
              className={cn(
                "mt-2 flex items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-sm ring-2 transition",
                error ? "ring-coral" : "ring-ink/10 focus-within:ring-violet2"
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
                className="min-touch min-w-0 flex-1 bg-transparent text-[15px] font-semibold text-ink outline-none placeholder:text-muted/70 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={loading}
                className="min-touch inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-violet2 to-coral px-5 font-bold text-white shadow-glow transition hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
              >
                <Send className="h-4 w-4" aria-hidden />
                {t.demo.send}
              </button>
            </div>

            {error && (
              <p id="demo-error" role="alert" className="mt-3 inline-flex items-start gap-2 rounded-2xl bg-coral/10 px-4 py-3 text-sm font-bold text-[#C21846]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                {error}
              </p>
            )}

            <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.14em] text-muted">
              {t.demo.paste}
            </p>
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
                    className="min-touch inline-flex items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-ink shadow-sm ring-1 ring-ink/10 transition hover:ring-violet2 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <BrandIcon id={net.id} className="h-4 w-4" />
                    {net.name}
                  </button>
                );
              })}
            </div>
          </form>

          {!hasUserSent && !loading && (
            <p className="mt-7 inline-flex max-w-md items-start gap-2.5 rounded-3xl bg-white/70 px-4 py-3.5 text-sm font-semibold leading-relaxed text-muted ring-1 ring-ink/5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet2" aria-hidden />
              {t.demo.emptyHint}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={reset}
              className="min-touch inline-flex items-center gap-2 rounded-full bg-ink/5 px-5 text-sm font-bold text-ink transition hover:bg-ink/10 active:scale-95"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              {t.demo.reset}
            </button>
            <a
              href={BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-touch inline-flex items-center gap-2 rounded-full bg-ink px-5 text-sm font-bold text-ice transition hover:bg-violet2 active:scale-95"
            >
              <Send className="h-4 w-4" aria-hidden />
              {t.demo.openRealBot}
            </a>
          </div>
        </div>

        {/* O'ng: Telegram chat maketi */}
        <div className="relative">
          <span className="absolute -top-3.5 right-5 z-10 inline-flex items-center gap-1.5 rounded-full bg-amber2 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-ink shadow-card">
            {t.common.demoBadge}
          </span>
          <div className="overflow-hidden rounded-[32px] bg-white shadow-card ring-1 ring-ink/10">
            <div className="flex items-center gap-3 bg-ink px-5 py-4 text-white">
              <Vinyl className="h-10 w-10 shrink-0" spinning={false} label="K" />
              <div className="min-w-0">
                <p className="font-extrabold leading-tight">Kuyim</p>
                <p className="text-xs font-semibold text-white/60">@KuyimUZbot</p>
              </div>
              <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300" aria-hidden>
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              </span>
            </div>

            <div
              ref={chatRef}
              className="h-[440px] space-y-3.5 overflow-y-auto px-4 py-5 sm:px-5"
              style={{
                backgroundImage: "radial-gradient(rgba(20,18,58,.07) 1.2px, transparent 1.2px)",
                backgroundSize: "22px 22px",
                backgroundColor: "#EEF0FF",
              }}
              aria-live="polite"
            >
              {messages.map((m) => {
                if (m.role === "user") {
                  return (
                    <div key={m.id} className="flex justify-end">
                      <p className="max-w-[85%] break-all rounded-3xl rounded-br-md bg-violet2 px-4 py-2.5 text-[14.5px] font-semibold text-white shadow-sm">
                        {m.text}
                      </p>
                    </div>
                  );
                }
                if (m.text) {
                  return (
                    <div key={m.id} className="flex justify-start">
                      <p className="max-w-[85%] rounded-3xl rounded-bl-md bg-white px-4 py-2.5 text-[14.5px] font-semibold leading-relaxed text-ink shadow-sm ring-1 ring-ink/5">
                        {m.text}
                      </p>
                    </div>
                  );
                }
                const title =
                  m.kind === "carousel"
                    ? t.demo.resultCarousel
                    : m.kind === "photo"
                      ? t.demo.resultPhoto
                      : t.demo.resultVideo;
                const scenes = m.scenes ?? ["concert"];
                const cur = Math.min(slide, scenes.length - 1);
                return (
                  <div key={m.id} className="flex justify-start">
                    <div className="w-full max-w-[380px] rounded-3xl rounded-bl-md bg-white p-3 shadow-sm ring-1 ring-ink/5">
                      <p className="flex items-center gap-2 px-1 pb-2.5 text-sm font-extrabold text-ink">
                        {m.network && <BrandIcon id={m.network.id} className="h-4 w-4" />}
                        {title}
                        {m.network && (
                          <span className="font-bold text-muted">· {m.network.name}</span>
                        )}
                      </p>

                      <div className={cn("relative overflow-hidden bg-ink", m.kind === "carousel" ? "aspect-[4/3] rounded-2xl" : m.kind === "photo" ? "aspect-[4/3] rounded-2xl" : "aspect-video rounded-2xl")}>
                        <SceneArt scene={scenes[m.kind === "carousel" ? cur : 0]} />
                        {m.kind === "video" && (
                          <>
                            <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-ink shadow-card" aria-hidden>
                              <Play className="ml-0.5 h-5 w-5 fill-current" />
                            </span>
                            <span className="absolute bottom-2 right-2 rounded-md bg-inkdeep/80 px-1.5 py-0.5 text-[11px] font-bold text-white">
                              {t.demo.durationSample}
                            </span>
                          </>
                        )}
                        {m.kind === "carousel" && (
                          <>
                            <button
                              type="button"
                              aria-label={t.demo.prev}
                              onClick={() => setSlide((s) => (s - 1 + scenes.length) % scenes.length)}
                              className="min-touch absolute left-2 top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-full bg-inkdeep/55 text-white backdrop-blur transition hover:bg-inkdeep/80 active:scale-90"
                            >
                              <ChevronLeft className="h-5 w-5" aria-hidden />
                            </button>
                            <button
                              type="button"
                              aria-label={t.demo.next}
                              onClick={() => setSlide((s) => (s + 1) % scenes.length)}
                              className="min-touch absolute right-2 top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-full bg-inkdeep/55 text-white backdrop-blur transition hover:bg-inkdeep/80 active:scale-90"
                            >
                              <ChevronRight className="h-5 w-5" aria-hidden />
                            </button>
                            <span className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-inkdeep/60 px-2.5 py-1 text-[11px] font-bold text-white">
                              <span className="flex gap-1" aria-hidden>
                                {scenes.map((_, i) => (
                                  <span key={i} className={cn("h-1.5 w-1.5 rounded-full", i === cur ? "bg-white" : "bg-white/40")} />
                                ))}
                              </span>
                              {cur + 1}/{scenes.length} {t.demo.carouselOf}
                            </span>
                          </>
                        )}
                      </div>

                      <p className="px-1 pt-2.5 text-[13.5px] font-semibold leading-relaxed text-muted">
                        {t.demo.resultBody}
                      </p>

                      {m.musicFound && (
                        <div className="mt-2.5 flex items-center gap-2.5 rounded-2xl bg-ice px-3 py-2.5 ring-1 ring-ink/5">
                          <Vinyl className="h-8 w-8 shrink-0" />
                          <div className="min-w-0">
                            <p className="truncate text-[13px] font-extrabold text-ink">
                              {t.demo.musicFoundLine} {t.music.trackTitle}
                            </p>
                            <p className="truncate text-[11.5px] font-semibold text-muted">
                              {t.demo.sampleTrackArtist}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => showToast(t.demo.toastDemo)}
                          className="min-touch inline-flex items-center gap-1.5 rounded-full bg-ink px-4 text-[13px] font-bold text-ice transition hover:bg-violet2 active:scale-95"
                        >
                          <Download className="h-4 w-4" aria-hidden />
                          {t.demo.downloadDemo}
                        </button>
                        {!m.musicFound && m.network?.music && (
                          <button
                            type="button"
                            onClick={() => markMusic(m.id)}
                            className="min-touch inline-flex items-center gap-1.5 rounded-full bg-coral/10 px-4 text-[13px] font-bold text-[#C21846] ring-1 ring-coral/30 transition hover:bg-coral/20 active:scale-95"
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
                  <p className="inline-flex items-center gap-1.5 rounded-3xl rounded-bl-md bg-white px-4 py-3 shadow-sm ring-1 ring-ink/5" aria-hidden>
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="typing-dot h-2 w-2 rounded-full bg-violet2"
                        style={{ animationDelay: `${i * 0.16}s` }}
                      />
                    ))}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 border-t border-ink/5 bg-white px-5 py-3.5">
              <span className="min-touch inline-flex min-w-0 flex-1 items-center truncate text-sm font-semibold text-muted">
                {t.hero.phoneGreeting}…
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet2 to-coral text-white" aria-hidden>
                <Send className="h-4 w-4" />
              </span>
            </div>
          </div>

          {toast && (
            <div
              role="status"
              className="toast-in absolute -bottom-5 left-1/2 flex w-[92%] max-w-sm -translate-x-1/2 items-center gap-2.5 rounded-2xl bg-ink px-4 py-3.5 text-sm font-bold text-ice shadow-card sm:left-auto sm:right-4 sm:translate-x-0"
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
