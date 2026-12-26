"use client";

import { useState } from "react";
import { Check, Minus, Play } from "lucide-react";
import { NETWORKS, type NetworkFormat } from "@/lib/config/networks";
import type { Dictionary } from "@/lib/i18n/uz";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { Modal } from "@/components/ui/Modal";

function formatLabel(f: NetworkFormat, t: Dictionary) {
  if (f === "video") return t.common.formatsVideo;
  if (f === "photo") return t.common.formatsPhoto;
  return t.common.formatsCarousel;
}

// Tarmoqlar lentasi + to'liq jadval modali (route'ga bog'langan).
export function Networks({ t }: { t: Dictionary }) {
  const [open, setOpen] = useState(false);

  return (
    <section aria-label={t.networks.title} className="border-b border-ink/10 bg-ice">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-coral">
              {t.networks.eyebrow}
            </p>
            <h2 className="display mt-1.5 text-xl font-bold text-ink sm:text-2xl">
              {t.networks.title}
            </h2>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{t.networks.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="min-touch inline-flex items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-bold text-ice transition hover:bg-violet2 active:scale-95"
          >
            <Play className="h-4 w-4" aria-hidden />
            {t.networks.viewAll}
          </button>
        </div>
      </div>

      {/* Marquee lenta */}
      <div className="relative overflow-hidden pb-8" aria-hidden="true">
        <div className="animate-marquee flex w-max items-center gap-3 px-3">
          {[...NETWORKS, ...NETWORKS].map((n, i) => (
            <span
              key={`${n.id}-${i}`}
              className="inline-flex min-touch items-center gap-3 rounded-full bg-white px-5 shadow-sm ring-1 ring-ink/5"
            >
              <BrandIcon id={n.id} className="h-5 w-5" />
              <span className="text-[15px] font-extrabold text-ink">{n.name}</span>
              <span className="text-xs font-bold text-muted">
                {n.formats.map((f) => formatLabel(f, t)).join(" · ")}
              </span>
            </span>
          ))}
        </div>
      </div>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title={t.networks.modalTitle}
        closeLabel={t.common.close}
      >
        <p className="text-[15px] leading-relaxed text-muted">{t.networks.modalIntro}</p>
        <div className="mt-5 overflow-x-auto rounded-3xl bg-white ring-1 ring-ink/5">
          <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="bg-ink text-ice">
                <th scope="col" className="px-4 py-3.5 font-extrabold">{t.networks.colNetwork}</th>
                <th scope="col" className="px-4 py-3.5 font-extrabold">{t.networks.colFormats}</th>
                <th scope="col" className="px-4 py-3.5 font-extrabold">{t.networks.colMusic}</th>
                <th scope="col" className="px-4 py-3.5 font-extrabold">{t.networks.colCircle}</th>
              </tr>
            </thead>
            <tbody>
              {NETWORKS.map((n) => (
                <tr key={n.id} className="border-t border-ink/5">
                  <th scope="row" className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-2.5 font-extrabold text-ink">
                      <BrandIcon id={n.id} className="h-5 w-5" />
                      {n.name}
                    </span>
                  </th>
                  <td className="px-4 py-3.5">
                    <span className="flex flex-wrap gap-1.5">
                      {n.formats.map((f) => (
                        <span
                          key={f}
                          className="rounded-full bg-ice px-2.5 py-1 text-xs font-bold text-ink ring-1 ring-ink/10"
                        >
                          {formatLabel(f, t)}
                        </span>
                      ))}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    {n.music ? (
                      <span className="inline-flex items-center gap-1 font-bold text-violet2">
                        <Check className="h-4 w-4" aria-hidden /> {t.common.yes}
                      </span>
                    ) : (
                      <Minus className="h-4 w-4 text-muted" aria-hidden />
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    {n.circle ? (
                      <span className="inline-flex items-center gap-1 font-bold text-violet2">
                        <Check className="h-4 w-4" aria-hidden /> {t.common.yes}
                      </span>
                    ) : (
                      <Minus className="h-4 w-4 text-muted" aria-hidden />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[13px] font-semibold text-muted">{t.networks.note}</p>
      </Modal>
    </section>
  );
}
