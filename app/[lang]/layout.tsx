import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { LOCALE_CODES, SITE_URL, isLocale, localeInfo, type Locale } from "@/lib/config/site";
import { getDictionary } from "@/lib/i18n";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALE_CODES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = (isLocale(lang) ? lang : "uz") as Locale;
  const t = getDictionary(locale);
  const info = localeInfo(locale);

  const languages = Object.fromEntries(
    LOCALE_CODES.map((code) => [code, `${SITE_URL}/${code}/`])
  ) as Record<string, string>;

  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    applicationName: "Kuyim",
    keywords: ["Kuyim", "Telegram bot", "@KuyimUZbot", "circle video", "musiqa topish"],
    authors: [{ name: "Kuyim", url: SITE_URL }],
    creator: "Kuyim",
    alternates: {
      canonical: `${SITE_URL}/${locale}/`,
      languages: { ...languages, "x-default": `${SITE_URL}/uz/` },
    },
    openGraph: {
      type: "website",
      locale: info.ogLocale,
      url: `${SITE_URL}/${locale}/`,
      siteName: "Kuyim",
      title: t.meta.title,
      description: t.meta.description,
      images: [
        {
          url: `/og/${locale}.png`,
          width: 1200,
          height: 630,
          alt: `Kuyim — @KuyimUZbot`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [`/og/${locale}.png`],
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang} suppressHydrationWarning>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:font-bold focus:text-ice"
        >
          {t.common.skip}
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
