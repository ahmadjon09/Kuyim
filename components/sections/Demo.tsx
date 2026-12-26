"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  BadgeCheck,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  Info,
  Mic,
  MoreVertical,
  Music2,
  Paperclip,
  Play,
  RotateCcw,
  Search,
  Send,
  Smile,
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
  kind?: "video" | "photo" | "carousel" | "audio";
  network?: Network;
  images?: string[];
  musicFound?: boolean;
};

const SAMPLES: Array<{ networkId: string; url: string; image: string }> = [
  { networkId: "instagram", url: "https://www.instagram.com/reel/kuyim-demo/", image: "/images/concert.jpg" },
  { networkId: "tiktok", url: "https://www.tiktok.com/@kuyim/video/7300000000000000000", image: "/images/city-night.jpg" },
  { networkId: "youtube", url: "https://www.youtube.com/watch?v=kuyimdemo", image: "/images/mountain.jpg" },
];

let nextId = 2;

// Telegram Web (dark) ranglari — haqiqiy mijoz ko'rinishi
const TG = {
  sidebar: "#17212B",
  header: "#17212B",
  search: "#242F3D",
  chatBg: "#0E1621",
  bubble: "#182533",
  bubbleOut: "#2B5278",
  active: "#2B5278",
  blue: "#7AB3E8",
  blueBtn: "#6AB2F5",
  muted: "rgba(255,255,255,.5)",
};

export function Demo({ lang, t }: { lang: Locale; t: Dictionary }) {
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

  const nowTime = useMemo(
    () => new Intl.DateTimeFormat(lang, { hour: "2-digit", minute: "2-digit" }).format(new Date()),
    [lang]
  );
  const dateLabel = useMemo(() => {
    const s = new Intl.DateTimeFormat(lang, { day: "numeric", month: "long" }).format(new Date());
    return s.charAt(0).toUpperCase() + s.slice(1);
  }, [lang]);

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

  const sideChats = [
    {
      name: "Jasur",
      preview: `${t.hero.phoneMusicFound}: ${t.music.trackTitle}`,
      time: "17:42",
      badge: "2",
      avatarBg: "#4A7D5B",
      initials: "J",
    },
    {
      name: "Oila",
      preview: t.music.trackArtist,
      time: "16:08",
      badge: null as string | null,
      avatarBg: "#B07D4F",
      initials: "O",
    },
    {
      name: "Telegram",
      preview: t.footer.tagline,
      time: "12:30",
      badge: null as string | null,
      avatarBg: "#229ED9",
      initials: "",
    },
  ];

  return (
    <section id="demo" className="scroll-mt-16 bg-surface" aria-labelledby="demo-title">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 lg:py-24 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        {/* Chap: matn + havola formasi */}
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

        {/* O'ng: haqiqiy Telegram Web (dark) ko'rinishi */}
        <div className="relative">
          <span className="absolute -top-3.5 right-5 z-10 rounded-md bg-amber2 px-2.5 py-1.5 text-xs font-bold text-ink shadow-card">
            {t.common.demoBadge}
          </span>

          <div className="flex h-[520px] overflow-hidden rounded-2xl border border-black/20 text-white shadow-card sm:h-[560px] md:h-[600px]">
            {/* Chatlar ro'yxati (sidebar) */}
            <aside className="hidden w-[300px] shrink-0 flex-col bg-[#17212B] md:flex" aria-hidden="true">
              <div className="px-3 pb-2 pt-3">
                <div className="flex h-10 items-center gap-2 rounded-full bg-[#242F3D] px-3.5 text-[15px] text-white/40">
                  <Search className="h-[18px] w-[18px] shrink-0" />
                  {t.demo.search}
                </div>
              </div>

              <div className="min-h-0 flex-1 overflow-hidden py-1">
                {/* Kuyim (aktiv chat) */}
                <div className="flex items-center gap-3 px-3 py-2.5" style={{ backgroundColor: TG.active }}>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#242F3D] text-white ring-2 ring-white/20">
                    <LogoMark className="h-6 w-6" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-[15px] font-medium">Kuyim</span>
                      <span className="shrink-0 text-xs" style={{ color: loading ? TG.blue : TG.muted }}>{nowTime}</span>
                    </p>
                    <p className="truncate text-sm" style={{ color: loading ? TG.blue : TG.muted }}>
                      {loading ? t.demo.typing : t.demo.greeting}
                    </p>
                  </div>
                </div>

                {sideChats.map((c) => (
                  <div key={c.name} className="flex items-center gap-3 px-3 py-2.5 transition hover:bg-white/5">
                    <span
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[17px] font-medium text-white"
                      style={{ backgroundColor: c.avatarBg }}
                    >
                      {c.initials || <Send className="h-5 w-5 fill-current" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="flex items-baseline justify-between gap-2">
                        <span className="inline-flex min-w-0 items-center gap-1 text-[15px] font-medium">
                          <span className="truncate">{c.name}</span>
                          {c.name === "Telegram" && <BadgeCheck className="h-4 w-4 shrink-0 fill-[#229ED9] text-[#17212B]" />}
                        </span>
                        <span className="shrink-0 text-xs" style={{ color: TG.muted }}>{c.time}</span>
                      </p>
                      <p className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm" style={{ color: TG.muted }}>{c.preview}</span>
                        {c.badge && (
                          <span className="shrink-0 rounded-full bg-[#0AC774] px-1.5 py-px text-[11px] font-bold leading-4 text-white">
                            {c.badge}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            {/* Asosiy chat */}
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex h-14 shrink-0 items-center gap-3 px-3" style={{ backgroundColor: TG.header }}>
                <ChevronLeft className="h-6 w-6 text-white/80 md:hidden" aria-hidden />
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#242F3D] text-white">
                  <LogoMark className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-[15px] font-medium">Kuyim</p>
                  <p className="truncate text-[13px]" style={{ color: loading ? TG.blue : TG.muted }} aria-live="polite">
                    {loading ? t.demo.typing : t.demo.botLabel}
                  </p>
                </div>
                <Search className="h-5 w-5 shrink-0 text-white/70" aria-hidden />
                <MoreVertical className="h-5 w-5 shrink-0 text-white/70" aria-hidden />
              </div>

              <div
                ref={chatRef}
                className="min-h-0 flex-1 space-y-2.5 overflow-y-auto px-3.5 py-4 sm:px-5"
                style={{
                  backgroundColor: TG.chatBg,
                  backgroundImage: "radial-gradient(rgba(255,255,255,.05) 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                }}
                aria-live="polite"
              >
                <div className="flex justify-center pb-1">
                  <span className="rounded-full bg-[#182533]/90 px-3 py-1 text-xs font-medium text-white/70">{dateLabel}</span>
                </div>

                {messages.map((m) => {
                  if (m.role === "user") {
                    return (
                      <div key={m.id} className="flex justify-end">
                        <div className="max-w-[85%] rounded-2xl rounded-br-md px-3 py-2" style={{ backgroundColor: TG.bubbleOut }}>
                          <p className="break-all text-[14.5px] leading-relaxed text-white">{m.text}</p>
                          <p className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-white/55">
                            {nowTime}
                            <CheckCheck className="h-4 w-4 text-[#7FC4FB]" aria-hidden />
                          </p>
                        </div>
                      </div>
                    );
                  }
                  if (m.text) {
                    return (
                      <div key={m.id} className="flex justify-start">
                        <div className="max-w-[85%] rounded-2xl rounded-bl-md px-3 py-2" style={{ backgroundColor: TG.bubble }}>
                          <p className="text-[14.5px] leading-relaxed text-white/90">{m.text}</p>
                          <p className="mt-0.5 text-right text-[11px] text-white/40">{nowTime}</p>
                        </div>
                      </div>
                    );
                  }
                  const title =
                    m.kind === "carousel"
                      ? t.demo.resultCarousel
                      : m.kind === "photo"
                        ? t.demo.resultPhoto
                        : m.kind === "audio"
                          ? t.demo.resultAudio
                          : t.demo.resultVideo;
                  const images = m.images ?? ["/images/concert.jpg"];
                  const cur = Math.min(slide, images.length - 1);
                  return (
                    <div key={m.id} className="flex flex-col items-start">
                      <div className="w-full max-w-[380px] rounded-2xl rounded-bl-md p-[5px]" style={{ backgroundColor: TG.bubble }}>
                        <div className={cn("relative overflow-hidden rounded-[14px] bg-black", m.kind === "video" ? "aspect-video" : "aspect-[4/3]")}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={images[m.kind === "carousel" ? cur : 0]} alt="" className="h-full w-full object-cover" loading="lazy" />
                          {m.kind === "video" && (
                            <>
                              <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm" aria-hidden>
                                <Play className="ml-0.5 h-5 w-5 fill-current" />
                              </span>
                              <span className="absolute bottom-2 right-2 rounded-md bg-black/55 px-1.5 py-0.5 text-[11px] font-medium text-white">
                                {t.demo.durationSample}
                              </span>
                            </>
                          )}
                          {m.kind === "audio" && (
                            <span className="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white">
                              <Music2 className="h-3.5 w-3.5" aria-hidden />
                              {t.demo.resultAudio}
                            </span>
                          )}
                          {m.kind === "carousel" && (
                            <>
                              <button
                                type="button"
                                aria-label={t.demo.prev}
                                onClick={() => setSlide((s) => (s - 1 + images.length) % images.length)}
                                className="min-touch absolute left-2 top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65 active:scale-90"
                              >
                                <ChevronLeft className="h-5 w-5" aria-hidden />
                              </button>
                              <button
                                type="button"
                                aria-label={t.demo.next}
                                onClick={() => setSlide((s) => (s + 1) % images.length)}
                                className="min-touch absolute right-2 top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65 active:scale-90"
                              >
                                <ChevronRight className="h-5 w-5" aria-hidden />
                              </button>
                              {m.network && (
                                <span className="absolute left-2 top-2 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2 py-1 text-[11px] font-medium text-white">
                                  <BrandIcon id={m.network.id} className="h-3.5 w-3.5" />
                                  {m.network.name}
                                </span>
                              )}
                              <span className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white">
                                <span className="flex gap-1" aria-hidden>
                                  {images.map((_, i) => (
                                    <span key={i} className={cn("h-1.5 w-1.5 rounded-full", i === cur ? "bg-white" : "bg-white/40")} />
                                  ))}
                                </span>
                                {cur + 1}/{images.length}
                              </span>
                            </>
                          )}
                        </div>

                        <div className="px-2 pb-1 pt-2">
                          <p className="text-[14px] leading-relaxed text-white/85">
                            <span className="font-semibold text-white">{title}</span>
                            {m.network && <span className="text-white/50"> · {m.network.name}</span>} — {t.demo.resultBody}
                          </p>
                          {m.musicFound && (
                            <p className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium" style={{ color: TG.blue }}>
                              <Music2 className="h-3.5 w-3.5 shrink-0" aria-hidden />
                              <span className="truncate">{t.demo.musicFoundLine} {t.music.trackTitle} · {t.demo.sampleTrackArtist}</span>
                            </p>
                          )}
                          <p className="mt-1 text-right text-[11px] text-white/40">{nowTime}</p>
                        </div>
                      </div>

                      {/* Inline tugmalar (Telegram bot xabar tugmalari) */}
                      <div className="mt-1 w-full max-w-[380px] divide-y divide-black/40 overflow-hidden rounded-xl" style={{ backgroundColor: TG.bubble }}>
                        <button
                          type="button"
                          onClick={() => showToast(t.demo.toastDemo)}
                          className="min-touch flex w-full items-center justify-center gap-2 px-4 text-[14px] font-medium transition hover:bg-white/5 active:scale-[0.99]"
                          style={{ color: TG.blueBtn }}
                        >
                          <Download className="h-4 w-4" aria-hidden />
                          {t.demo.downloadDemo}
                        </button>
                        {!m.musicFound && m.network?.music && (
                          <button
                            type="button"
                            onClick={() => markMusic(m.id)}
                            className="min-touch flex w-full items-center justify-center gap-2 px-4 text-[14px] font-medium transition hover:bg-white/5 active:scale-[0.99]"
                            style={{ color: TG.blueBtn }}
                          >
                            <Music2 className="h-4 w-4" aria-hidden />
                            {t.demo.musicButton}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {loading && (
                  <div className="flex justify-start" aria-label={t.demo.typing}>
                    <p className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md px-4 py-3" style={{ backgroundColor: TG.bubble }} aria-hidden>
                      {[0, 1, 2].map((i) => (
                        <span key={i} className="typing-dot h-2 w-2 rounded-full bg-white/70" style={{ animationDelay: `${i * 0.16}s` }} />
                      ))}
                    </p>
                  </div>
                )}
              </div>

              {/* Xabar yozish qatori (chap forma bilan sinxron) */}
              <form
                className="flex shrink-0 items-center gap-1 px-3 py-2"
                style={{ backgroundColor: TG.header }}
                onSubmit={(e) => {
                  e.preventDefault();
                  submit(input);
                }}
              >
                <span className="p-2 text-white/50" aria-hidden>
                  <Smile className="h-6 w-6" />
                </span>
                <input
                  type="text"
                  value={input}
                  disabled={loading}
                  onChange={(e) => {
                    setInput(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder={t.hero.phoneGreeting}
                  aria-label={t.demo.inputLabel}
                  aria-invalid={error ? "true" : undefined}
                  className="min-h-[44px] min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-white/40 disabled:opacity-50"
                />
                <span className="hidden p-2 text-white/50 sm:block" aria-hidden>
                  <Paperclip className="h-5 w-5" />
                </span>
                {input.trim() ? (
                  <button
                    type="submit"
                    disabled={loading}
                    aria-label={t.demo.send}
                    className="min-touch inline-flex items-center justify-center rounded-full p-2 text-[#5DADE2] transition hover:text-[#7FC4FB] active:scale-90 disabled:opacity-50"
                  >
                    <Send className="h-6 w-6 fill-current" aria-hidden />
                  </button>
                ) : (
                  <span className="p-2 text-white/50" aria-hidden>
                    <Mic className="h-6 w-6" />
                  </span>
                )}
              </form>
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
