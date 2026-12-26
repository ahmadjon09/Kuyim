// Saytning yagona konfiguratsiyasi: bot havolasi, tillar va tarmoqlar.
// MUHIM: tarmoqlar ro'yxatini ishga tushirishdan oldin egasi tasdiqlashi kerak (DECISIONS.md ga qarang).

export const SITE_URL = "https://kuyim.uz";
export const BOT_URL = "https://t.me/KuyimUZbot";
export const BOT_HANDLE = "@KuyimUZbot";

export type Locale = "uz" | "ru" | "en" | "tr" | "kk";

export type LocaleInfo = {
  code: Locale;
  // Til tanlash menyusida ko'rsatiladigan mahalliy nomi
  nativeName: string;
  // Qisqa yorliq (UZ, RU, EN...)
  short: string;
  ogLocale: string;
};

// 5 til: o'zbek (asosiy), rus, ingliz, turk, qozoq. Routing: /uz /ru /en /tr /kk
export const LOCALES: LocaleInfo[] = [
  { code: "uz", nativeName: "Oʻzbekcha", short: "UZ", ogLocale: "uz_UZ" },
  { code: "ru", nativeName: "Русский", short: "RU", ogLocale: "ru_RU" },
  { code: "en", nativeName: "English", short: "EN", ogLocale: "en_US" },
  { code: "tr", nativeName: "Türkçe", short: "TR", ogLocale: "tr_TR" },
  { code: "kk", nativeName: "Қазақша", short: "KK", ogLocale: "kk_KZ" },
];

export const DEFAULT_LOCALE: Locale = "uz";
export const LOCALE_CODES = LOCALES.map((l) => l.code) as Locale[];

export function isLocale(value: string): value is Locale {
  return (LOCALE_CODES as string[]).includes(value);
}

export function localeInfo(code: Locale): LocaleInfo {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}
