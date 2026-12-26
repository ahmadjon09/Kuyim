import { Send } from "lucide-react";
import { BOT_HANDLE, BOT_URL } from "@/lib/config/site";
import type { Dictionary } from "@/lib/i18n/uz";
import { Eyebrow } from "@/components/sections/SectionHead";

// Yakuniy CTA: ochiq fon, bitta aniq tugma. QR — faqat desktopda.
export function FinalCta({ t }: { t: Dictionary }) {
  return (
    <section className="bg-surface" aria-labelledby="cta-title">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 lg:py-24 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <Eyebrow>{t.cta.eyebrow}</Eyebrow>
          <h2 id="cta-title" className="display mt-3 text-4xl leading-[1.1] text-ink">
            {t.cta.title}
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted">{t.cta.subtitle}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-touch inline-flex items-center gap-2 rounded-[10px] bg-ink px-6 font-semibold text-white transition hover:bg-black active:scale-[0.98]"
            >
              <Send className="h-4 w-4" aria-hidden />
              {t.cta.button}
            </a>
            <span className="text-[15px] font-medium text-muted">{BOT_HANDLE}</span>
          </div>
        </div>

        <figure className="hidden shrink-0 items-center gap-5 rounded-2xl border border-line bg-white p-5 lg:flex" aria-label={t.cta.qrLabel}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/qr-kuyim.svg" alt={`${t.cta.qrLabel} — ${BOT_HANDLE}`} width={128} height={128} className="h-32 w-32" />
          <figcaption className="max-w-[160px]">
            <span className="block text-[15px] font-semibold leading-snug text-ink">{t.cta.qrLabel}</span>
            <span className="mt-1.5 block text-sm text-muted">{BOT_HANDLE}</span>
          </figcaption>
        </figure>
        <p className="text-[15px] text-muted lg:hidden">{t.cta.note}</p>
      </div>
    </section>
  );
}
