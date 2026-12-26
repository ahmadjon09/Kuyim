"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/uz";
import { Eyebrow } from "./SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

// FAQ: kartochkasiz, chiziqli ro'yxat. Custom accordion (ARIA bilan).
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
    <section id="faq" className="scroll-mt-16 bg-white" aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-3xl px-4 py-16 lg:py-24 sm:px-6">
        <Eyebrow>{t.faq.eyebrow}</Eyebrow>
        <h2 id="faq-title" className="display mt-3 text-4xl leading-[1.1] text-ink">
          {t.faq.title}
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-8 text-muted">{t.faq.subtitle}</p>

        <Reveal><div className="mt-10 border-t border-line">
          {t.faq.items.map((item, i) => {
            const isOpen = open === i;
            const btnId = `faq-btn-${uid}-${i}`;
            const panelId = `faq-panel-${uid}-${i}`;
            return (
              <div key={item.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={btnId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="min-touch flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-[17px] font-semibold text-ink">{item.q}</span>
                    <span
                      className={cn("shrink-0 text-muted transition-transform duration-300", isOpen && "rotate-45 text-ink")}
                      aria-hidden
                    >
                      <Plus className="h-5 w-5" />
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={btnId} className="faq-panel" data-open={isOpen}>
                  <div>
                    <p className="max-w-2xl pb-6 leading-7 text-muted">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div></Reveal>
      </div>
    </section>
  );
}
