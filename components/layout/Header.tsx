"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Menu, Send } from "lucide-react";
import { BOT_URL, LOCALES, localeInfo, type Locale } from "@/lib/config/site";
import type { Dictionary } from "@/lib/i18n/uz";
import { Logo } from "@/components/brand/Logo";
import { Magnetic } from "@/components/ui/Magnetic";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";

export function Header({ lang, t }: { lang: Locale; t: Dictionary }) {
  const pathname = usePathname() ?? `/${lang}/`;
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Til menyusi: tashqarida bosilsa / Escape — yopiladi
  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: PointerEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  const isHome = pathname.replace(/\/$/, "") === `/${lang}`;
  const isLegal = pathname.includes("/privacy") || pathname.includes("/terms");
  const sectionHref = (hash: string) => (isHome ? hash : `/${lang}/${hash}`);

  const links = [
    { href: sectionHref("#demo"), label: t.nav.demo },
    { href: sectionHref("#music"), label: t.nav.music },
    { href: sectionHref("#circle"), label: t.nav.circle },
    { href: sectionHref("#how"), label: t.nav.how },
    { href: sectionHref("#apk"), label: t.nav.apk },
    { href: sectionHref("#faq"), label: t.nav.faq },
  ];

  function pathForLocale(code: Locale): string {
    const rest = pathname.replace(/^\/(uz|ru|en|tr|kk)/, "");
    return `/${code}${rest.startsWith("/") ? rest : `/${rest}`}`;
  }

  function goToSection(hash: string) {
    const wasOpen = mobileOpen;
    setMobileOpen(false);
    if (wasOpen) window.history.back();
    if (!isHome) {
      window.location.href = `/${lang}/${hash}`;
      return;
    }
    // Modal history yozuvi yopilgach (popstate) aylantirish
    window.setTimeout(() => {
      const target = document.querySelector(hash);
      const lenis = (window as unknown as { __kuyimLenis?: { scrollTo: (t: Element, o?: object) => void } }).__kuyimLenis;
      if (target && lenis) lenis.scrollTo(target, { offset: -84 });
      else target?.scrollIntoView({ behavior: "smooth" });
    }, 380);
  }

  const darkText = scrolled || isLegal;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[80] transition-all duration-300",
          scrolled ? "bg-ice/90 shadow-[0_10px_40px_-18px_rgba(11,10,40,.35)] backdrop-blur-xl" : "bg-transparent"
        )}
      >
        <div className="safe-pad mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href={`/${lang}/`} aria-label="Kuyim" className="min-touch inline-flex items-center rounded-full">
            <Logo dark={darkText} />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={cn(
                  "min-touch inline-flex items-center rounded-full px-3.5 text-[15px] font-semibold transition hover:bg-white/10",
                  darkText ? "text-ink hover:bg-ink/5" : "text-white/85 hover:text-white"
                )}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Til tanlash (custom dropdown) */}
            <div ref={langRef} className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={langOpen}
                aria-label={t.nav.language}
                onClick={() => setLangOpen((v) => !v)}
                className={cn(
                  "min-touch inline-flex items-center gap-1.5 rounded-full px-3.5 text-sm font-bold transition active:scale-95",
                  darkText
                    ? "bg-ink/5 text-ink hover:bg-ink/10"
                    : "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20"
                )}
              >
                {localeInfo(lang).short}
                <ChevronDown
                  className={cn("h-4 w-4 transition-transform", langOpen && "rotate-180")}
                  aria-hidden
                />
              </button>
              {langOpen && (
                <div
                  role="menu"
                  aria-label={t.nav.language}
                  className="absolute right-0 top-[calc(100%+10px)] w-56 overflow-hidden rounded-3xl bg-white p-1.5 shadow-card ring-1 ring-ink/10"
                >
                  {LOCALES.map((loc) => (
                    <a
                      key={loc.code}
                      role="menuitemradio"
                      aria-checked={loc.code === lang}
                      href={pathForLocale(loc.code)}
                      hrefLang={loc.code}
                      onClick={() => setLangOpen(false)}
                      className={cn(
                        "min-touch flex items-center justify-between gap-3 rounded-2xl px-3.5 text-[15px] font-semibold text-ink transition hover:bg-ice",
                        loc.code === lang && "bg-ice"
                      )}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="display inline-flex h-7 w-9 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-ice">
                          {loc.short}
                        </span>
                        {loc.nativeName}
                      </span>
                      {loc.code === lang && <Check className="h-4 w-4 text-violet2" aria-hidden />}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <Magnetic className="hidden sm:block">
              <a
                href={BOT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-touch inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet2 to-coral px-5 text-[15px] font-bold text-white shadow-glow transition hover:brightness-110 active:scale-95"
              >
                <Send className="h-4 w-4" aria-hidden />
                {t.nav.cta}
              </a>
            </Magnetic>

            <button
              type="button"
              aria-label={t.nav.menuOpen}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className={cn(
                "min-touch inline-flex items-center justify-center rounded-full transition active:scale-95 lg:hidden",
                darkText ? "bg-ink/5 text-ink" : "bg-white/10 text-white ring-1 ring-white/25"
              )}
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* Mobil menyu — route'ga bog'langan modal (orqaga = yopish) */}
      <Modal
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        title="Kuyim"
        closeLabel={t.nav.menuClose}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1 pb-2">
          {links.map((l, i) => (
            <button
              key={l.href}
              type="button"
              onClick={() => goToSection(l.href)}
              className="min-touch flex items-center justify-between rounded-2xl px-4 text-left text-lg font-bold text-ink transition hover:bg-ink/5 active:scale-[0.99]"
            >
              {l.label}
              <span className="display text-xs font-semibold text-muted">
                0{i + 1}
              </span>
            </button>
          ))}
          <a
            href={BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-touch mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet2 to-coral px-5 font-bold text-white shadow-glow active:scale-95"
          >
            <Send className="h-4 w-4" aria-hidden />
            {t.nav.cta}
          </a>

          <p className="px-4 pb-1 pt-5 text-xs font-bold uppercase tracking-[0.14em] text-muted">
            {t.nav.language}
          </p>
          <div className="grid grid-cols-5 gap-2 px-2">
            {LOCALES.map((loc) => (
              <a
                key={loc.code}
                href={pathForLocale(loc.code)}
                hrefLang={loc.code}
                aria-current={loc.code === lang ? "true" : undefined}
                className={cn(
                  "min-touch inline-flex items-center justify-center rounded-2xl text-sm font-extrabold transition active:scale-95",
                  loc.code === lang
                    ? "bg-ink text-ice"
                    : "bg-ink/5 text-ink hover:bg-ink/10"
                )}
              >
                {loc.short}
              </a>
            ))}
          </div>
        </nav>
      </Modal>
    </>
  );
}
