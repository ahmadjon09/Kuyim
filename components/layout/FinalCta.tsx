import { Send } from "lucide-react";
import { BOT_HANDLE, BOT_URL } from "@/lib/config/site";
import type { Dictionary } from "@/lib/i18n/uz";
import { Eyebrow } from "@/components/sections/SectionHead";
import { Vinyl } from "@/components/visuals/Vinyl";

export function FinalCta({ t }: { t: Dictionary }) {
  return (
    <section className="relative overflow-hidden bg-inkdeep text-white" aria-labelledby="cta-title">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -right-44 top-0 h-[480px] w-[480px] rounded-full border border-white/10" />
        <div className="absolute -right-20 top-24 h-[300px] w-[300px] rounded-full border border-dashed border-amber2/30" />
        <div className="absolute -left-44 bottom-0 h-[420px] w-[420px] rounded-full border border-violet2/30" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 py-20 sm:px-6 lg:flex-row lg:justify-between lg:px-8 lg:py-28">
        <div className="max-w-2xl text-center lg:text-left">
          <Eyebrow dark>{t.cta.eyebrow}</Eyebrow>
          <h2 id="cta-title" className="display mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">
            {t.cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-white/70 lg:mx-0">
            {t.cta.subtitle}
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
            <a
              href={BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-touch inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-violet2 to-coral px-8 text-lg font-extrabold text-white shadow-glow transition hover:brightness-110 active:scale-95"
            >
              <Send className="h-5 w-5" aria-hidden />
              {t.cta.button}
            </a>
            <p className="text-sm font-bold text-white/50">{BOT_HANDLE}</p>
          </div>
        </div>

        {/* QR kod — faqat ish stoli (desktop) ko'rinishida, talab bo'yicha */}
        <figure className="hidden shrink-0 items-center gap-5 rounded-[32px] bg-white p-5 text-ink shadow-card lg:flex" aria-label={t.cta.qrLabel}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/qr-kuyim.svg" alt={`${t.cta.qrLabel} — ${BOT_HANDLE}`} width={132} height={132} className="h-[132px] w-[132px]" />
          <figcaption className="max-w-[150px]">
            <Vinyl className="mb-3 h-10 w-10" spinning={false} label="K" />
            <span className="block text-[15px] font-extrabold leading-snug">{t.cta.qrLabel}</span>
            <span className="mt-1 block text-sm font-bold text-muted">{BOT_HANDLE}</span>
          </figcaption>
        </figure>
        <p className="text-center text-sm font-semibold text-white/45 lg:hidden">{t.cta.note}</p>
      </div>
    </section>
  );
}
