import type { Locale } from "@/lib/config/site";
import type { Dictionary } from "./uz";
import { uz } from "./uz";
import { ru } from "./ru";
import { en } from "./en";
import { tr } from "./tr";
import { kk } from "./kk";

export type { Dictionary };

const DICTIONARIES: Record<Locale, Dictionary> = { uz, ru, en, tr, kk };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
