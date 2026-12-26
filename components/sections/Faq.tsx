"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/uz";
import { Eyebrow } from "./SectionHead";
import { cn } from "@/lib/utils";

// Custom accordion: klaviatura va screen reader bilan ishlaydi.
export function Faq({ t }: { t: Dictionary }) {
  const [open, setOpen] = useState(0);
  const uid = useId().replace(/:/g, "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section id="faq" className="scroll-mt-20 bg-white" aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="text-center">
          <Eyebrow>{t.faq.eyebrow}</Eyebrow>
          <h2 id="faq-title" className="display mt-4 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
            {t.faq.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-muted">{t.faq.subtitle}</p>
        </div>

        <div className="mt-12 space-y-3">
          {t.faq.items.map((item, i) => {
            const isOpen = open === i;
            const btnId = `faq-btn-${uid}-${i}`;
            const panelId = `faq-panel-${uid}-${i}`;
            return (
              <div
                key={item.q}
                className={cn(
                  "overflow-hidden rounded-[26px] ring-1 transition",
                  isOpen ? "bg-ice shadow-sm ring-ink/10" : "bg-white ring-ink/10 hover:ring-violet2/40"
                )}
              >
                <h3>
                  <button
                    type="button"
                    id={btnId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="min-touch flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                  >
                    <span className="text-[16.5px] font-extrabold text-ink">{item.q}</span>
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                        isOpen ? "rotate-45 bg-coral text-white" : "bg-ink/5 text-ink"
                      )}
                      aria-hidden
                    >
                      <Plus className="h-5 w-5" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="faq-panel"
                  data-open={isOpen}
                >
                  <div>
                    <p className="px-5 pb-5 leading-relaxed text-muted sm:px-6">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
