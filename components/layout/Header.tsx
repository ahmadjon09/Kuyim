"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Menu, Send } from "lucide-react";
import { BOT_URL, LOCALES, localeInfo, type Locale } from "@/lib/config/site";
import type { Dictionary } from "@/lib/i18n/uz";
import { Logo } from "@/components/brand/Logo";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/utils";

export function Header({ lang, t }: { lang: Locale; t: Dictionary }) {
  const pathname = usePathname() ?? `/${lang}/`;
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const el = progressRef.current;
        if (!el) return;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
        el.style.width = `${pct.toFixed(2)}%`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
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
    window.setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }, 380);
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[80] border-b border-line bg-white/85 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link href={`/${lang}/`} aria-label="Kuyim" className="min-touch inline-flex items-center rounded-lg">
            <Logo dark />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="min-touch inline-flex items-center rounded-lg px-3 text-[15px] font-medium text-muted transition hover:text-ink"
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
                className="min-touch inline-flex items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-ink transition hover:bg-surface active:scale-95"
              >
                {localeInfo(lang).short}
                <ChevronDown className={cn("h-4 w-4 text-muted transition-transform", langOpen && "rotate-180")} aria-hidden />
              </button>
              {langOpen && (
                <div
                  role="menu"
                  aria-label={t.nav.language}
                  className="absolute right-0 top-[calc(100%+8px)] w-52 rounded-xl border border-line bg-white p-1.5 shadow-card"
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
                        "min-touch flex items-center justify-between gap-3 rounded-lg px-3 text-[15px] font-medium text-ink transition hover:bg-surface",
                        loc.code === lang && "bg-surface font-semibold"
                      )}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="inline-flex h-6 w-8 items-center justify-center rounded-md bg-ink text-[10px] font-bold text-white">
                          {loc.short}
                        </span>
                        {loc.nativeName}
                      </span>
                      {loc.code === lang && <Check className="h-4 w-4 text-accent" aria-hidden />}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href={BOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-touch hidden items-center gap-2 rounded-[10px] bg-ink px-4 text-[15px] font-semibold text-white transition hover:bg-black active:scale-95 sm:inline-flex"
            >
              <Send className="h-4 w-4" aria-hidden />
              {t.nav.cta}
            </a>

            <button
              type="button"
              aria-label={t.nav.menuOpen}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="min-touch inline-flex items-center justify-center rounded-lg text-ink transition hover:bg-surface active:scale-95 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
        <div ref={progressRef} className="absolute bottom-0 left-0 h-[2px] bg-accent" style={{ width: "0%" }} aria-hidden />
      </header>

      {/* Mobil menyu — route'ga bog'langan modal */}
      <Modal open={mobileOpen} onOpenChange={setMobileOpen} title="Kuyim" closeLabel={t.nav.menuClose}>
        <nav aria-label="Mobile" className="flex flex-col">
          {links.map((l) => (
            <button
              key={l.href}
              type="button"
              onClick={() => goToSection(l.href.startsWith("#") ? l.href : l.href.split("/").pop() ?? "#demo")}
              className="min-touch flex items-center rounded-lg px-3 text-left text-[17px] font-semibold text-ink transition hover:bg-surface"
            >
              {l.label}
            </button>
          ))}
          <a
            href={BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-touch mt-4 inline-flex items-center justify-center gap-2 rounded-[10px] bg-ink px-5 font-semibold text-white active:scale-95"
          >
            <Send className="h-4 w-4" aria-hidden />
            {t.nav.cta}
          </a>
          <p className="px-3 pb-2 pt-6 text-sm font-medium text-muted">{t.nav.language}</p>
          <div className="grid grid-cols-5 gap-2 px-1">
            {LOCALES.map((loc) => (
              <a
                key={loc.code}
                href={pathForLocale(loc.code)}
                hrefLang={loc.code}
                aria-current={loc.code === lang ? "true" : undefined}
                className={cn(
                  "min-touch inline-flex items-center justify-center rounded-lg border text-sm font-bold transition active:scale-95",
                  loc.code === lang
                    ? "border-ink bg-ink text-white"
                    : "border-line text-ink hover:bg-surface"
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
