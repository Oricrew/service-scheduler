"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import { routing } from "@/i18n/routing";

type Locale = (typeof routing.locales)[number];

const labels: Record<Locale, string> = {
  es: "ES",
  en: "EN",
  pt: "PT",
};

type LanguageSwitcherProps = {
  currentLocale: Locale;
  ariaLabel: string;
  tone?: "light" | "dark";
};

export function LanguageSwitcher({
  currentLocale,
  ariaLabel,
  tone = "light",
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, maybeLocale, ...rest] = pathname.split("/");
  const pathWithoutLocale = routing.locales.includes(maybeLocale as Locale)
    ? rest.join("/")
    : [maybeLocale, ...rest].filter(Boolean).join("/");
  const query = searchParams.toString();

  const shellClass =
    tone === "dark"
      ? "flex rounded-full border border-white/20 bg-white/5 p-0.5"
      : "flex rounded-full bg-white p-1 shadow-sm ring-1 ring-slate-200";

  return (
    <nav aria-label={ariaLabel} className={shellClass}>
      {routing.locales.map((locale) => {
        const href = `/${locale}${pathWithoutLocale ? `/${pathWithoutLocale}` : ""}${query ? `?${query}` : ""}`;
        const isActive = locale === currentLocale;

        return (
          <Link
            aria-current={isActive ? "page" : undefined}
            className={[
              "grid h-7 min-w-7 place-items-center rounded-full px-2 text-xs font-bold transition sm:h-8 sm:min-w-8 sm:text-sm",
              tone === "dark"
                ? isActive
                  ? "bg-brand-cobalt text-brand-on-navy"
                  : "text-brand-navy-muted hover:text-brand-on-navy"
                : isActive
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
            ].join(" ")}
            href={href}
            key={locale}
          >
            {labels[locale]}
          </Link>
        );
      })}
    </nav>
  );
}
