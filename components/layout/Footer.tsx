import Link from "next/link";
import { Send } from "lucide-react";
import { BOT_HANDLE, BOT_URL, type Locale } from "@/lib/config/site";
import type { Dictionary } from "@/lib/i18n/uz";
import { Logo } from "@/components/brand/Logo";
import { BrandIcon } from "@/components/brand/BrandIcon";

export function Footer({ lang, t, home = true }: { lang: Locale; t: Dictionary; home?: boolean }) {
  const sec = (hash: string) => (home ? hash : `/${lang}/${hash}`);
  const anchors = [
    { href: sec("#demo"), label: t.nav.demo },
    { href: sec("#music"), label: t.nav.music },
    { href: sec("#circle"), label: t.nav.circle },
    { href: sec("#how"), label: t.nav.how },
    { href: sec("#apk"), label: t.nav.apk },
    { href: sec("#faq"), label: t.nav.faq },
  ];

  return (
    <footer className="border-t border-white/10 bg-inkdeep text-white">
      <div className="safe-pad mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 leading-relaxed text-white/65">{t.footer.tagline}</p>
            <a
              href={BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-touch mt-5 inline-flex items-center gap-2.5 rounded-full bg-white/10 px-4 font-bold ring-1 ring-white/20 transition hover:bg-white/20 active:scale-95"
            >
              <BrandIcon id="telegram" className="h-4 w-4" monochrome />
              {t.footer.madeFor}
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-2 sm:grid-cols-3">
            {anchors.map((a) => (
              <a
                key={a.href}
                href={a.href}
                className="min-touch inline-flex items-center text-[15px] font-semibold text-white/70 transition hover:text-white"
              >
                {a.label}
              </a>
            ))}
            <Link
              href={`/${lang}/privacy/`}
              className="min-touch inline-flex items-center text-[15px] font-semibold text-white/70 transition hover:text-white"
            >
              {t.footer.privacy}
            </Link>
            <Link
              href={`/${lang}/terms/`}
              className="min-touch inline-flex items-center text-[15px] font-semibold text-white/70 transition hover:text-white"
            >
              {t.footer.terms}
            </Link>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm font-medium text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Kuyim · {BOT_HANDLE} · {t.footer.rights}
          </p>
          <p className="inline-flex items-center gap-2">
            <Send className="h-3.5 w-3.5" aria-hidden />
            {t.footer.demoNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
