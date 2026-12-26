"use client";

import { useState } from "react";
import { ArrowRight, Check, Minus } from "lucide-react";
import { NETWORKS, type Network, type NetworkFormat, type NetworkGroup } from "@/lib/config/networks";
import type { Dictionary } from "@/lib/i18n/uz";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { Modal } from "@/components/ui/Modal";

function formatLabel(f: NetworkFormat, t: Dictionary) {
  if (f === "video") return t.common.formatsVideo;
  if (f === "photo") return t.common.formatsPhoto;
  if (f === "audio") return t.common.formatsAudio;
  return t.common.formatsCarousel;
}

function GroupTable({ group, t }: { group: NetworkGroup; t: Dictionary }) {
  const rows: Network[] = NETWORKS.filter((n) => n.group === group);
  return (
    <div>
      <h3 className="text-[15px] font-bold text-ink">
        {group === "parser" ? t.networks.groupParser : t.networks.groupCobalt}
      </h3>
      <div className="mt-2.5 overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
          <thead>
            <tr className="bg-surface text-ink">
              <th scope="col" className="px-4 py-3 font-semibold">{t.networks.colNetwork}</th>
              <th scope="col" className="px-4 py-3 font-semibold">{t.networks.colFormats}</th>
              <th scope="col" className="px-4 py-3 font-semibold">{t.networks.colMusic}</th>
              <th scope="col" className="px-4 py-3 font-semibold">{t.networks.colCircle}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((n) => (
              <tr key={n.id} className="border-t border-line">
                <th scope="row" className="px-4 py-3">
                  <span className="inline-flex items-center gap-2.5 font-semibold text-ink">
                    <BrandIcon id={n.id} className="h-5 w-5 shrink-0" />
                    {n.name}
                  </span>
                </th>
                <td className="px-4 py-3">
                  <span className="flex flex-wrap gap-1.5">
                    {n.formats.map((f) => (
                      <span key={f} className="rounded-md bg-surface px-2 py-1 text-xs font-semibold text-ink">
                        {formatLabel(f, t)}
                      </span>
                    ))}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {n.music ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-ink">
                      <Check className="h-4 w-4 text-accent" aria-hidden /> {t.common.yes}
                    </span>
                  ) : (
                    <Minus className="h-4 w-4 text-muted" aria-hidden />
                  )}
                </td>
                <td className="px-4 py-3">
                  {n.circle ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-ink">
                      <Check className="h-4 w-4 text-accent" aria-hidden /> {t.common.yes}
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
    </div>
  );
}

// Platformalar qatori (asosiy 8 ta) + to'liq guruhlangan jadval modali.
export function Networks({ t }: { t: Dictionary }) {
  const [open, setOpen] = useState(false);
  const featured = NETWORKS.filter((n) => n.featured);

  return (
    <section aria-label={t.networks.title} className="border-y border-line bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {featured.map((n) => (
              <li key={n.id} className="inline-flex items-center gap-2.5">
                <BrandIcon id={n.id} className="h-5 w-5 shrink-0" />
                <span className="text-[15px] font-semibold text-ink">{n.name}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="min-touch inline-flex items-center gap-1.5 rounded-lg text-[15px] font-semibold text-accent transition hover:underline active:scale-95"
          >
            {t.networks.viewAll}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <p className="mt-4 max-w-2xl text-[15px] leading-6 text-muted">{t.networks.subtitle}</p>
      </div>

      <Modal open={open} onOpenChange={setOpen} title={t.networks.modalTitle} closeLabel={t.common.close}>
        <p className="leading-7 text-muted">{t.networks.modalIntro}</p>
        <div className="mt-6 space-y-8">
          <GroupTable group="parser" t={t} />
          <GroupTable group="cobalt" t={t} />
        </div>
        <p className="mt-5 text-sm text-muted">{t.networks.note}</p>
      </Modal>
    </section>
  );
}
