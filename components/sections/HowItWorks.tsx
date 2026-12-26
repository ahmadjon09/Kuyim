import { Copy, Send, FileDown } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/uz";
import { Eyebrow } from "./SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const ICONS = [Copy, Send, FileDown];

// 3 ta haqiqiy qadam: bir xil kartochka qatori emas, zinapoya chizig'i bo'ylab.
export function HowItWorks({ t }: { t: Dictionary }) {
  return (
    <section id="how" className="scroll-mt-20 bg-ice" aria-labelledby="how-title">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <Eyebrow>{t.how.eyebrow}</Eyebrow>
          <h2 id="how-title" className="display mt-4 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
            {t.how.title}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">{t.how.subtitle}</p>
        </div>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-10">
          {/* zinapoya chizig'i */}
          <svg
            className="pointer-events-none absolute -top-8 left-0 hidden h-16 w-full text-violet2/50 md:block"
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path d="M0 52 H330 V26 H660 V8 H1000" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="9 9" strokeLinecap="round" />
          </svg>

          {t.how.steps.map((step, i) => {
            const Icon = ICONS[i];
            return (
              <li key={step.title} className={cn(i === 1 && "md:translate-y-8", i === 2 && "md:translate-y-16")}>
                <Reveal delay={i * 120}>
                  <div className="group relative rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-ink/5 transition hover:shadow-card sm:p-7">
                    <div className="flex items-start justify-between">
                      <span
                        className={cn(
                          "display text-5xl font-black leading-none",
                          i === 0 && "text-violet2",
                          i === 1 && "text-coral",
                          i === 2 && "text-amber2"
                        )}
                        aria-hidden
                      >
                        0{i + 1}
                      </span>
                      <span
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-card transition group-hover:-rotate-6",
                          i === 0 && "bg-violet2",
                          i === 1 && "bg-coral",
                          i === 2 && "bg-amber2"
                        )}
                      >
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-extrabold text-ink">{step.title}</h3>
                    <p className="mt-2.5 leading-relaxed text-muted">{step.body}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
