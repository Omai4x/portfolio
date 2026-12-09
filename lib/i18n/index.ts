import en, { type Dictionary } from "./en";
import fr from "./fr";

export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { en, fr };

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);
export const getDictionary = (locale: Locale) => dictionaries[locale];

/** Replace {key} placeholders. */
export const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_, k: string) => values[k] ?? `{${k}}`);

/** A locale-prefixed path: href("fr", "/work") → "/fr/work". */
export const href = (locale: Locale, path = "") => `/${locale}${path === "/" ? "" : path}`;
