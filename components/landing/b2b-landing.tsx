import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { B2bDemoForm } from "@/components/landing/b2b-demo-form";
import { BrandLogo } from "@/components/landing/brand-logo";
import {
  IconArrowRight,
  IconBank,
  IconCalculator,
  IconCalendar,
  IconCheck,
  IconClock,
  IconGlobe,
  IconLock,
  IconMail,
  IconMapPin,
  IconUsers,
  IconWhatsapp,
  IconWind,
} from "@/components/landing/landing-icons";
import { LanguageSwitcher } from "@/components/language-switcher";
import { routing } from "@/i18n/routing";
import {
  caseStudyBenefitIds,
  heroProofIds,
  landingFeatureIds,
  landingSectionIds,
  landingTradeIds,
  pricingTermIds,
  refrigoDemoPath,
  refrigoFlowStepIds,
} from "@/lib/landing/constants";
import {
  getPublicContactEmail,
  getPublicWhatsappContact,
} from "@/lib/landing/public-contact";

type Locale = (typeof routing.locales)[number];

type B2bLandingProps = {
  locale: Locale;
};

function landingCtaClass(extra = "") {
  return [
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition",
    extra,
  ]
    .filter(Boolean)
    .join(" ");
}

export async function B2bLanding({ locale }: B2bLandingProps) {
  const t = await getTranslations({ locale, namespace: "Home" });
  const tc = await getTranslations({ locale, namespace: "Clients" });
  const loginHref = `/${locale}/login`;
  const homeHref = `/${locale}`;
  const refrigoName = tc("refrigo.name");
  const currentYear = new Date().getFullYear();
  const contactEmail = getPublicContactEmail();
  const whatsappContact = getPublicWhatsappContact(
    t("whatsapp.prefillMessage"),
  );

  return (
    <div className="min-h-screen bg-surface-elevated text-brand-navy">
      <header className="border-b border-white/10 bg-brand-navy">
        <div className="mx-auto flex w-full max-w-[min(1300px,calc(100%-2.5rem))] flex-wrap items-center justify-between gap-3 py-3 sm:gap-4 sm:py-0 lg:h-[4.375rem] lg:flex-nowrap">
          <BrandLogo
            href={homeHref}
            logoAlt={t("logoAlt")}
            wordmark={t("brandWordmark")}
          />
          <nav
            aria-label={t("nav.ariaMain")}
            className="order-3 flex w-full gap-5 border-t border-white/10 pt-3 text-sm font-semibold text-brand-navy-subtle sm:order-none sm:w-auto sm:border-0 sm:pt-0 lg:mr-auto lg:ml-4"
          >
            <a
              className="hover:text-brand-on-navy"
              href={`#${landingSectionIds.demo}`}
            >
              {t("nav.demo")}
            </a>
            <a
              className="hover:text-brand-on-navy"
              href={`#${landingSectionIds.includes}`}
            >
              {t("nav.includes")}
            </a>
            <a
              className="hover:text-brand-on-navy"
              href={`#${landingSectionIds.pricing}`}
            >
              {t("nav.pricing")}
            </a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-2.5">
            <LanguageSwitcher
              ariaLabel={t("languageSwitcher.ariaLabel")}
              currentLocale={locale}
              tone="dark"
            />
            <Link
              className="hidden h-9 items-center rounded-full border border-white/30 px-3.5 text-xs font-semibold text-brand-navy-muted hover:text-brand-on-navy sm:inline-flex"
              href={loginHref}
            >
              {t("nav.internalAccess")}
            </Link>
            <a
              className={landingCtaClass(
                "rounded-full bg-brand-cobalt px-4 py-2 text-xs text-brand-on-navy hover:bg-brand-cobalt-hover",
              )}
              href={`#${landingSectionIds.requestDemo}`}
            >
              {t("nav.requestDemo")}
            </a>
          </div>
        </div>
      </header>

      <main id={landingSectionIds.top}>
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-navy via-brand-navy to-brand-navy-soft py-10 sm:py-12 lg:py-14">
          <div className="pointer-events-none absolute -top-24 right-0 size-[650px] rounded-full bg-[radial-gradient(circle,var(--color-brand-cobalt)_0%,transparent_68%)] opacity-40" />
          <div className="relative mx-auto grid w-full max-w-[min(1300px,calc(100%-2.5rem))] gap-8 lg:grid-cols-[1.3fr_0.85fr] lg:items-center lg:gap-12">
            <div>
              <span className="inline-flex rounded-full bg-brand-amber px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-brand-amber-foreground">
                {t("hero.eyebrow")}
              </span>
              <h1 className="mt-5 text-balance text-4xl font-extrabold leading-tight tracking-tight text-brand-on-navy sm:text-5xl">
                {t("hero.titleLine1")}{" "}
                <span className="text-brand-cobalt-muted">
                  {t("hero.titleLine2")}
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-navy-subtle sm:text-lg">
                {t("hero.description")}
              </p>
              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <a
                  className={landingCtaClass(
                    "bg-brand-cobalt text-brand-on-navy shadow-lg shadow-brand-cobalt/30 hover:bg-brand-cobalt-hover",
                  )}
                  href={`#${landingSectionIds.requestDemo}`}
                >
                  {t("hero.primaryCta")}
                  <IconArrowRight className="size-4" />
                </a>
                <Link
                  className={landingCtaClass(
                    "border border-white/35 bg-white/5 text-brand-on-navy hover:bg-white/10",
                  )}
                  href={refrigoDemoPath}
                >
                  {t("hero.secondaryCta", { client: refrigoName })}
                </Link>
              </div>
              <div className="mt-6 hidden flex-wrap items-center gap-5 text-sm text-brand-navy-muted sm:flex">
                {heroProofIds.map((proofId) => (
                  <span
                    className="inline-flex items-center gap-2"
                    key={proofId}
                  >
                    <IconCheck className="size-4 text-brand-amber" />
                    {t(`hero.proof.${proofId}`)}
                  </span>
                ))}
              </div>
            </div>

            <HeroPreviewCard t={t} />
          </div>
        </section>

        <section className="py-10 sm:py-14" id={landingSectionIds.demo}>
          <div className="mx-auto grid w-full max-w-[min(1300px,calc(100%-2.5rem))] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-cobalt">
                {t("caseStudy.eyebrow")}
              </span>
              <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
                {t("caseStudy.title", { client: refrigoName })}
              </h2>
              <ul className="mt-6 grid gap-4">
                {caseStudyBenefitIds.map((benefitId) => (
                  <li className="flex gap-3" key={benefitId}>
                    <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-brand-cobalt-light text-brand-cobalt">
                      <IconCheck className="size-3.5" />
                    </span>
                    <div>
                      <strong className="block text-sm font-bold">
                        {t(`caseStudy.benefits.${benefitId}.title`)}
                      </strong>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {t(`caseStudy.benefits.${benefitId}.description`)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                className={landingCtaClass(
                  "mt-7 w-full bg-brand-navy text-brand-on-navy hover:bg-brand-navy/90 sm:w-auto",
                )}
                href={refrigoDemoPath}
              >
                {t("caseStudy.cta", { client: refrigoName })}
              </Link>
            </div>

            <RefrigoPreview refrigoName={refrigoName} t={t} />
          </div>
        </section>

        <section
          className="border-y border-border bg-surface py-10 sm:py-14"
          id={landingSectionIds.includes}
        >
          <div className="mx-auto w-full max-w-[min(1300px,calc(100%-2.5rem))]">
            <div className="mb-7 flex flex-col gap-3 lg:mb-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-brand-cobalt">
                  {t("includes.eyebrow")}
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {t("includes.title")}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted lg:text-base">
                {t("includes.description")}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {landingFeatureIds.map((featureId) => (
                <article
                  className="rounded-2xl border border-border bg-surface-elevated p-5 sm:p-6"
                  key={featureId}
                >
                  <div className="mb-4 grid size-10 place-items-center rounded-xl bg-brand-cobalt-light text-brand-cobalt">
                    {featureId === "quoting" ? (
                      <IconCalculator className="size-5" />
                    ) : null}
                    {featureId === "booking" ? (
                      <IconCalendar className="size-5" />
                    ) : null}
                    {featureId === "supervision" ? (
                      <IconUsers className="size-5" />
                    ) : null}
                    {featureId === "branding" ? (
                      <IconGlobe className="size-5" />
                    ) : null}
                  </div>
                  <h3 className="text-base font-bold">
                    {t(`includes.features.${featureId}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {t(`includes.features.${featureId}.description`)}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-7">
              <span className="w-full text-center text-xs font-bold text-muted sm:mr-1 sm:w-auto">
                {t("includes.tradesLabel")}
              </span>
              {landingTradeIds.map((tradeId) => (
                <span
                  className="rounded-full border border-border bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-foreground/85"
                  key={tradeId}
                >
                  {t(`includes.trades.${tradeId}`)}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-14" id={landingSectionIds.pricing}>
          <div className="mx-auto w-full max-w-[min(1300px,calc(100%-2.5rem))]">
            <div className="mb-7 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-brand-cobalt">
                  {t("pricing.eyebrow")}
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {t("pricing.title")}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted lg:text-base">
                {t("pricing.description")}
              </p>
            </div>
            <div className="grid overflow-hidden rounded-3xl border-2 border-brand-cobalt shadow-xl shadow-brand-cobalt/10 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="bg-gradient-to-br from-brand-cobalt-light to-surface-elevated p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-base font-bold">
                    {t("pricing.planName")}
                  </span>
                  <span className="rounded-full bg-brand-amber px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-brand-amber-foreground">
                    {t("pricing.planBadge")}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-baseline gap-2">
                  <span className="text-base font-semibold text-muted">
                    {t("pricing.fromLabel")}
                  </span>
                  <strong className="text-5xl font-extrabold tracking-tight sm:text-6xl">
                    {t("pricing.implementationAmount")}
                  </strong>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {t("pricing.implementationNote")}
                </p>
                <div className="mt-6 flex flex-col gap-1 border-t border-brand-cobalt-muted pt-5 sm:flex-row sm:items-center sm:gap-4">
                  <strong className="text-2xl font-extrabold tracking-tight">
                    {t("pricing.monthlyAmount")}{" "}
                    <span className="text-sm font-medium text-muted">
                      {t("pricing.monthlySuffix")}
                    </span>
                  </strong>
                  <p className="text-sm leading-relaxed text-muted">
                    {t("pricing.monthlyNote")}
                  </p>
                </div>
              </div>
              <div className="border-t border-brand-cobalt-muted bg-surface-elevated p-6 sm:p-8 lg:border-t-0 lg:border-l">
                <h3 className="text-xl font-bold">{t("pricing.termsTitle")}</h3>
                <ul className="mt-5 grid gap-3">
                  {pricingTermIds.map((termId) => (
                    <li
                      className="flex gap-3 text-sm leading-relaxed"
                      key={termId}
                    >
                      {termId === "paymentMethods" ? (
                        <IconBank className="mt-0.5 size-4 shrink-0 text-brand-cobalt" />
                      ) : null}
                      {termId === "splitPayment" ? (
                        <IconCheck className="mt-0.5 size-4 shrink-0 text-brand-cobalt" />
                      ) : null}
                      {termId === "noCheckout" ? (
                        <IconClock className="mt-0.5 size-4 shrink-0 text-brand-cobalt" />
                      ) : null}
                      <span>{t(`pricing.terms.${termId}`)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                  <a
                    className={landingCtaClass(
                      "min-w-[11.875rem] bg-brand-cobalt text-brand-on-navy hover:bg-brand-cobalt-hover",
                    )}
                    href={`#${landingSectionIds.requestDemo}`}
                  >
                    {t("pricing.primaryCta")}
                  </a>
                  {whatsappContact ? (
                    <a
                      className="inline-flex items-center gap-2 text-sm font-bold text-whatsapp-text underline underline-offset-2"
                      href={whatsappContact.url}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <IconWhatsapp className="size-4" />
                      {t("pricing.whatsappCta")}
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="bg-brand-navy py-10 text-brand-on-navy sm:py-14"
          id={landingSectionIds.requestDemo}
        >
          <div className="mx-auto grid w-full max-w-[min(1300px,calc(100%-2.5rem))] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-amber">
                {t("contact.eyebrow")}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {t("contact.title")}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-brand-navy-muted sm:text-base">
                {t("contact.description")}
              </p>
              <div className="mt-7 grid gap-3">
                {contactEmail ? (
                  <a
                    className="inline-flex items-center gap-3 text-sm text-brand-navy-subtle hover:text-brand-on-navy"
                    href={`mailto:${contactEmail}`}
                  >
                    <IconMail className="size-4 text-brand-amber" />
                    {contactEmail}
                  </a>
                ) : null}
                {whatsappContact ? (
                  <a
                    className="inline-flex w-fit items-center gap-2 rounded-full border border-whatsapp/50 bg-whatsapp/10 px-3 py-2 text-sm font-semibold text-emerald-300"
                    href={whatsappContact.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <span className="grid size-6 place-items-center rounded-full bg-whatsapp text-brand-on-navy">
                      <IconWhatsapp className="size-3.5" />
                    </span>
                    {t("contact.whatsappLabel", {
                      number: whatsappContact.displayNumber,
                    })}
                  </a>
                ) : null}
                <p className="inline-flex items-center gap-3 text-sm text-brand-navy-subtle">
                  <IconMapPin className="size-4 text-brand-amber" />
                  {t("contact.location")}
                </p>
                <p className="inline-flex items-center gap-3 text-sm text-brand-navy-subtle">
                  <IconClock className="size-4 text-brand-amber" />
                  {t("contact.hours")}
                </p>
              </div>
            </div>
            <B2bDemoForm
              locale={locale}
              whatsappUrl={whatsappContact?.url ?? null}
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-brand-navy-deep py-5 text-brand-navy-muted">
        <div className="mx-auto flex w-full max-w-[min(1300px,calc(100%-2.5rem))] flex-col gap-3 text-xs sm:flex-row sm:items-center sm:justify-between">
          <BrandLogo
            href={homeHref}
            logoAlt={t("logoAlt")}
            markClassName="size-7 shrink-0"
            wordmark={t("brandWordmark")}
            wordmarkClassName="text-base"
          />
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
            <span>{t("footer.location")}</span>
            {contactEmail ? (
              <a
                className="hover:text-brand-on-navy"
                href={`mailto:${contactEmail}`}
              >
                {contactEmail}
              </a>
            ) : null}
          </div>
          <span>{t("footer.copyright", { year: currentYear })}</span>
        </div>
      </footer>
    </div>
  );
}

type HomeTranslator = Awaited<ReturnType<typeof getTranslations>>;

function HeroPreviewCard({ t }: { t: HomeTranslator }) {
  return (
    <div
      aria-label={t("hero.preview.ariaLabel")}
      className="overflow-hidden rounded-2xl border border-white/25 bg-surface-elevated shadow-2xl shadow-black/40"
    >
      <div className="hidden h-9 items-center gap-1.5 border-b border-border bg-slate-100 px-4 sm:flex">
        <span className="size-2 rounded-full bg-slate-300" />
        <span className="size-2 rounded-full bg-slate-300" />
        <span className="size-2 rounded-full bg-slate-300" />
        <span className="mx-auto inline-flex -translate-x-3 items-center gap-1 text-[11px] text-muted">
          <IconLock className="size-3" />
          {t("hero.preview.chromeLabel")}
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold">
            <span className="grid size-8 place-items-center rounded-lg bg-brand-cobalt-light text-brand-cobalt">
              <IconUsers className="size-4" />
            </span>
            {t("hero.preview.companyLabel")}
          </div>
          <span className="rounded-full bg-status-warn-bg px-2.5 py-1 text-[11px] font-bold text-status-warn-text">
            {t("hero.preview.status")}
          </span>
        </div>
        <h3 className="text-xl font-bold">{t("hero.preview.visitTitle")}</h3>
        <div className="mt-4 flex gap-3 rounded-xl border border-brand-cobalt-muted bg-brand-cobalt-light p-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-cobalt text-brand-on-navy">
            <IconWind className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <strong className="block text-sm leading-snug">
              {t("hero.preview.serviceTitle")}
            </strong>
            <small className="mt-0.5 block text-xs text-muted">
              {t("hero.preview.serviceSubtitle")}
            </small>
          </div>
          <span className="grid size-5 place-items-center rounded-full bg-brand-cobalt text-brand-on-navy">
            <IconCheck className="size-3" />
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-border p-2.5">
            <small className="flex items-center gap-1 text-[11px] text-muted">
              <IconMapPin className="size-3" />
              {t("hero.preview.locationLabel")}
            </small>
            <strong className="mt-1 block text-xs font-semibold">
              {t("hero.preview.locationValue")}
            </strong>
          </div>
          <div className="rounded-xl border border-border p-2.5">
            <small className="flex items-center gap-1 text-[11px] text-muted">
              <IconCalendar className="size-3" />
              {t("hero.preview.slotLabel")}
            </small>
            <strong className="mt-1 block text-xs font-semibold">
              {t("hero.preview.slotValue")}
            </strong>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
          <span className="text-xs text-muted">
            {t("hero.preview.quoteLabel")}
          </span>
          <strong className="text-2xl font-extrabold tracking-tight">
            {t("hero.preview.quoteValue")}
          </strong>
        </div>
        <div className="mt-3 grid grid-cols-[1fr_1.2fr] gap-2">
          <span className="inline-flex min-h-10 items-center justify-center rounded-lg border border-border text-xs font-bold text-foreground/80">
            {t("hero.preview.detailAction")}
          </span>
          <span className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg bg-brand-navy text-xs font-bold text-brand-on-navy">
            {t("hero.preview.assignAction")}
            <IconArrowRight className="size-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

function RefrigoPreview({
  refrigoName,
  t,
}: {
  refrigoName: string;
  t: HomeTranslator;
}) {
  const clientLogo = "/clients/refrigo/logotipo.png";

  return (
    <div className="rounded-3xl border border-border bg-slate-100 p-3 sm:p-5">
      <div className="overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-lg">
        <div className="flex h-9 items-center gap-1.5 border-b border-border bg-slate-100 px-4">
          <span className="size-2 rounded-full bg-slate-300" />
          <span className="size-2 rounded-full bg-slate-300" />
          <span className="size-2 rounded-full bg-slate-300" />
          <span className="mx-auto inline-flex -translate-x-3 items-center gap-1 text-[11px] text-muted">
            <IconLock className="size-3" />
            {t("caseStudy.preview.urlLabel")}
          </span>
        </div>
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <div className="flex items-center gap-2">
            <Image
              alt={t("caseStudy.preview.logoAlt", { client: refrigoName })}
              className="h-6 w-auto"
              height={24}
              src={clientLogo}
              width={80}
            />
            <span className="text-lg font-black tracking-tight text-showcase-indigo">
              {refrigoName}
            </span>
          </div>
          <span className="text-[10px] font-medium text-muted">
            {t("caseStudy.preview.illustrativeLabel")}
          </span>
        </div>
        <div className="grid lg:grid-cols-[12rem_1fr]">
          <ol className="flex flex-col gap-1 border-b border-border bg-slate-50 p-3 text-[11px] text-muted lg:border-b-0 lg:border-r">
            {refrigoFlowStepIds.map((stepId, index) => {
              const isActive = stepId === "review";
              return (
                <li
                  className={[
                    "flex items-center gap-2 rounded-lg px-2 py-1.5",
                    isActive
                      ? "bg-showcase-indigo font-semibold text-brand-on-navy"
                      : "",
                  ].join(" ")}
                  key={stepId}
                >
                  <span
                    className={[
                      "grid size-5 place-items-center rounded-full text-[10px] font-bold",
                      isActive
                        ? "bg-brand-on-navy text-showcase-indigo"
                        : "bg-slate-200 text-showcase-indigo",
                    ].join(" ")}
                  >
                    {index + 1}
                  </span>
                  {t(`caseStudy.preview.steps.${stepId}`)}
                </li>
              );
            })}
          </ol>
          <div className="p-4 sm:p-5">
            <p className="text-[11px] font-semibold text-muted">
              {t("caseStudy.preview.progress")}
            </p>
            <h3 className="mt-1 text-lg font-bold text-showcase-indigo">
              {t("caseStudy.preview.reviewTitle")}
            </h3>
            <div className="mt-3 overflow-hidden rounded-xl border border-border">
              {(["service", "equipment", "zone", "slot"] as const).map(
                (rowId) => (
                  <div
                    className="flex items-center justify-between gap-3 border-b border-slate-100 px-3 py-2 text-xs last:border-0"
                    key={rowId}
                  >
                    <span className="text-muted">
                      {t(`caseStudy.preview.rows.${rowId}.label`)}
                    </span>
                    <strong className="text-right font-semibold">
                      {t(`caseStudy.preview.rows.${rowId}.value`)}
                    </strong>
                  </div>
                ),
              )}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-muted">
              <span>{t("caseStudy.preview.quoteLabel")}</span>
              <strong className="text-xl font-extrabold tracking-tight text-showcase-indigo">
                {t("caseStudy.preview.quoteValue")}
              </strong>
            </div>
            <div className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-whatsapp-border bg-whatsapp-soft px-3 py-2 text-xs font-bold text-whatsapp-text">
              <IconWhatsapp className="size-4" />
              {t("caseStudy.preview.whatsappAction")}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
