import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { LOCALE_CODES, LOCALES, SITE_URL, isLocale, localeInfo, type Locale } from "@/lib/config/site";
import { getDictionary } from "@/lib/i18n";
import "../globals.css";

export const dynamicParams = false;

// Viewport va tema (SEO/UX signallari)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#12181F",
  colorScheme: "light",
};

const KEYWORDS: Record<Locale, string[]> = {
  uz: ["Kuyim", "Telegram bot", "@KuyimUZbot", "video ajratish", "musiqa topish", "dumaloq video", "karusel yuklash"],
  ru: ["Kuyim", "Telegram-бот", "@KuyimUZbot", "скачать видео", "найти музыку", "кружок", "карусель"],
  en: ["Kuyim", "Telegram bot", "@KuyimUZbot", "extract video", "find music in video", "circle video", "carousel"],
  tr: ["Kuyim", "Telegram botu", "@KuyimUZbot", "video ayırma", "müzik bulma", "daire video", "carousel"],
  kk: ["Kuyim", "Telegram боты", "@KuyimUZbot", "бейнені бөлу", "музыканы табу", "дөңгелек бейне", "карусель"],
};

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
    keywords: KEYWORDS[locale],
    authors: [{ name: "Kuyim", url: SITE_URL }],
    creator: "Kuyim",
    alternates: {
      canonical: `${SITE_URL}/${locale}/`,
      languages: { ...languages, "x-default": `${SITE_URL}/uz/` },
    },
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/favicon.svg", type: "image/svg+xml" },
      ],
      shortcut: "/favicon.svg",
      apple: "/apple-touch-icon.png",
    },
    openGraph: {
      type: "website",
      locale: info.ogLocale,
      alternateLocale: LOCALES.map((l) => l.ogLocale).filter((o) => o !== info.ogLocale),
      url: `${SITE_URL}/${locale}/`,
      siteName: "Kuyim",
      title: t.meta.title,
      description: t.meta.description,
      images: [
        {
          url: `/og/${locale}.jpg`,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: `Kuyim — @KuyimUZbot`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [`/og/${locale}.jpg`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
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
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-3 focus:font-semibold focus:text-white"
        >
          {t.common.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
