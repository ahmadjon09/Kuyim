import Link from "next/link";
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
    <footer className="bg-inkdeep text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 leading-7 text-white/60">{t.footer.tagline}</p>
            <a
              href={BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-touch mt-5 inline-flex items-center gap-2.5 rounded-[10px] border border-white/15 px-4 text-sm font-semibold transition hover:bg-white/10 active:scale-[0.98]"
            >
              <BrandIcon id="telegram" className="h-4 w-4" monochrome />
              {t.footer.madeFor}
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-3 sm:gap-x-16">
            {anchors.map((a) => (
              <a key={a.href} href={a.href} className="min-touch inline-flex items-center text-[15px] text-white/65 transition hover:text-white">
                {a.label}
              </a>
            ))}
            <Link href={`/${lang}/privacy/`} className="min-touch inline-flex items-center text-[15px] text-white/65 transition hover:text-white">
              {t.footer.privacy}
            </Link>
            <Link href={`/${lang}/terms/`} className="min-touch inline-flex items-center text-[15px] text-white/65 transition hover:text-white">
              {t.footer.terms}
            </Link>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Kuyim · {BOT_HANDLE} · {t.footer.rights}
          </p>
          <p>{t.footer.demoNote}</p>
        </div>
      </div>
    </footer>
  );
}
