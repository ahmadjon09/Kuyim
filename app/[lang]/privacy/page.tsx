import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Send } from "lucide-react";
import { BOT_URL, SITE_URL, isLocale, type Locale } from "@/lib/config/site";
import { getDictionary } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = (isLocale(lang) ? lang : "uz") as Locale;
  const t = getDictionary(locale);
  return {
    title: `${t.legal.privacy.title} — Kuyim`,
    description: t.legal.privacy.intro,
    alternates: { canonical: `${SITE_URL}/${locale}/privacy/` },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const legal = t.legal.privacy;

  return (
    <>
      <Header lang={lang} t={t} />
      <main id="main" className="bg-ice pb-20 pt-[108px]">
        <article className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href={`/${lang}/`}
            className="min-touch inline-flex items-center gap-2 rounded-full bg-white px-4 font-bold text-ink shadow-sm ring-1 ring-ink/10 transition hover:ring-violet2 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            {t.common.backHome}
          </Link>
          <h1 className="display mt-8 text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
            {legal.title}
          </h1>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">{legal.intro}</p>
          {legal.sections.map((s) => (
            <section key={s.h} className="mt-9">
              <h2 className="text-xl font-extrabold text-ink">{s.h}</h2>
              <p className="mt-2.5 leading-relaxed text-muted">{s.p}</p>
            </section>
          ))}
          <a
            href={BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-touch mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet2 to-coral px-6 font-bold text-white shadow-glow transition hover:brightness-110 active:scale-95"
          >
            <Send className="h-4 w-4" aria-hidden />
            {t.nav.cta}
          </a>
        </article>
      </main>
      <Footer lang={lang} t={t} home={false} />
    </>
  );
}
