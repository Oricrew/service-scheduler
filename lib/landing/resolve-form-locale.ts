import { hasLocale } from "next-intl";

import { routing } from "@/i18n/routing";

type Locale = (typeof routing.locales)[number];

export function resolveB2bDemoFormLocale(rawLocale: string): Locale {
  return hasLocale(routing.locales, rawLocale)
    ? (rawLocale as Locale)
    : routing.defaultLocale;
}
