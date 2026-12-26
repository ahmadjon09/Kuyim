import { notFound } from "next/navigation";
import { BOT_URL, SITE_URL, isLocale } from "@/lib/config/site";
import { getDictionary } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FinalCta } from "@/components/layout/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Networks } from "@/components/sections/Networks";
import { Demo } from "@/components/sections/Demo";
import { MusicFinder } from "@/components/sections/MusicFinder";
import { CirclePlayground } from "@/components/sections/CirclePlayground";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ApkSoon } from "@/components/sections/ApkSoon";
import { Faq } from "@/components/sections/Faq";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Kuyim",
        url: `${SITE_URL}/${lang}/`,
        inLanguage: lang,
      },
      {
        "@type": "SoftwareApplication",
        name: "Kuyim",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Telegram",
        url: BOT_URL,
        description: t.meta.description,
        inLanguage: lang,
        author: { "@type": "Organization", name: "Kuyim", url: SITE_URL },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header lang={lang} t={t} />
      <main id="main">
        <Hero lang={lang} t={t} />
        <Networks t={t} />
        <Demo lang={lang} t={t} />
        <MusicFinder t={t} />
        <CirclePlayground t={t} />
        <HowItWorks t={t} />
        <ApkSoon t={t} />
        <Faq t={t} />
        <FinalCta t={t} />
      </main>
      <Footer lang={lang} t={t} />
    </>
  );
}
