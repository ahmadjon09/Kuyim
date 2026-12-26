import { ArrowDown, Music2, Play, Send } from "lucide-react";
import { BOT_URL, type Locale } from "@/lib/config/site";
import type { Dictionary } from "@/lib/i18n/uz";
import { PhoneFrame } from "@/components/ui/Phone";
import { LogoMark } from "@/components/brand/Logo";

// Hero: chapda aniq matn, o'ngda real foto + chat UI. Scroll effektlari yo'q —
// sahifa oddiy va tez ochiladi (unslop: chrome sokin, vizual — mahsulotning o'zi).
export function Hero({ lang: _lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section className="bg-white" aria-label="Kuyim">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 pb-24 pt-32 sm:px-6 lg:grid-cols-2 lg:pt-40">
        <div>
          <h1 className="display text-[42px] leading-[1.05] text-ink sm:text-6xl">
            <span className="block">{t.hero.titleLines[0]}</span>
            <span className="block text-[#75808D]">{t.hero.titleLines[1]}</span>
            <span className="block text-[#75808D]">{t.hero.titleLines[2]}</span>
          </h1>

          <p className="mt-6 max-w-[480px] text-lg leading-8 text-muted">{t.hero.subtitle}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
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

          <p className="mt-5 text-[15px] text-muted">{t.hero.note}</p>

          <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2" aria-label={t.hero.kinds.join(", ")}>
            {t.hero.kinds.map((k) => (
              <li key={k} className="text-[15px] font-medium text-ink/70">
                {k}
              </li>
            ))}
          </ul>
        </div>

        {/* Telefon: real foto-video kadr + uning ustida Telegram chat UI */}
        <div className="flex justify-center lg:justify-end">
          <PhoneFrame>
            <div className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-video.jpg"
                alt={t.hero.subtitle}
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
            <span
              className="absolute left-1/2 top-[38%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-card"
              aria-hidden
            >
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>

            {/* Pastdagi chat kartasi */}
            <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white p-3 shadow-card">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                  <LogoMark className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-tight text-ink">Kuyim</p>
                  <p className="truncate text-xs text-muted">@KuyimUZbot</p>
                </div>
                <span className="ml-auto rounded-md bg-surface px-2 py-1 text-[11px] font-semibold text-muted">
                  {t.common.demoBadge.split("·")[0].trim()}
                </span>
              </div>

              <div className="mt-3 flex justify-end">
                <p className="max-w-[85%] truncate rounded-xl rounded-br-md bg-accent px-3 py-2 text-[12.5px] font-medium text-white">
                  instagram.com/reel/…
                </p>
              </div>

              <div className="mt-3 flex items-center gap-2.5 border-t border-line pt-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/concert.jpg" alt="" className="h-10 w-10 shrink-0 rounded-lg object-cover" loading="lazy" />
                <div className="min-w-0 flex-1">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-accent">
                    <Music2 className="h-3.5 w-3.5" aria-hidden />
                    {t.hero.phoneMusicFound}
                  </p>
                  <p className="truncate text-[13px] font-bold leading-tight text-ink">{t.music.trackTitle}</p>
                  <p className="truncate text-[11.5px] text-muted">{t.hero.phoneSampleTrack}</p>
                </div>
              </div>
            </div>
          </PhoneFrame>
        </div>
      </div>
    </section>
  );
}
