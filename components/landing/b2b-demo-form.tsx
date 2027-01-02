"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";

import { submitB2bDemoRequest } from "@/app/[locale]/demo-request/actions";
import {
  initialState,
  type B2bDemoFormState,
} from "@/app/[locale]/demo-request/state";
import { IconArrowRight } from "@/components/landing/landing-icons";
import { demoVerticalIds } from "@/lib/landing/verticals";

type B2bDemoFormProps = {
  locale: string;
  whatsappUrl: string | null;
};

function getStatusMessage(
  state: B2bDemoFormState,
  t: ReturnType<typeof useTranslations>,
) {
  if (state.status === "idle") {
    return null;
  }

  if (state.status === "error" && state.errorKey) {
    return t(`errors.${state.errorKey}`);
  }

  if (state.status === "success") {
    return state.delivery === "skipped"
      ? t("success.fallback")
      : t("success.sent");
  }

  return null;
}

export function B2bDemoForm({ locale, whatsappUrl }: B2bDemoFormProps) {
  const t = useTranslations("Home.form");
  const [vertical, setVertical] = useState("");
  const [state, formAction, isPending] = useActionState(
    submitB2bDemoRequest,
    initialState,
  );
  const statusMessage = getStatusMessage(state, t);
  const statusRole = state.status === "error" ? "alert" : "status";

  return (
    <form
      action={formAction}
      className="rounded-[1.125rem] bg-surface-elevated p-6 text-foreground shadow-2xl shadow-black/20 sm:p-7"
    >
      <input name="locale" type="hidden" value={locale} />
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="text-xl font-bold tracking-tight">{t("title")}</h3>
        <span className="rounded-full bg-status-warn-bg px-2.5 py-1 text-[11px] font-bold text-status-warn-text">
          {t("durationBadge")}
        </span>
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="text-xs font-semibold text-foreground/80">
            {t("fields.name")}
          </span>
          <input
            autoComplete="name"
            className="h-11 rounded-landing border border-border px-3 text-sm outline-none focus:border-brand-cobalt focus:ring-2 focus:ring-brand-cobalt/20"
            name="name"
            placeholder={t("placeholders.name")}
            required
            type="text"
          />
        </label>
        <label className="grid gap-1.5">
          <span className="text-xs font-semibold text-foreground/80">
            {t("fields.company")}
          </span>
          <input
            autoComplete="organization"
            className="h-11 rounded-landing border border-border px-3 text-sm outline-none focus:border-brand-cobalt focus:ring-2 focus:ring-brand-cobalt/20"
            name="company"
            placeholder={t("placeholders.company")}
            required
            type="text"
          />
        </label>
        <label className="grid gap-1.5 sm:col-span-2">
          <span className="text-xs font-semibold text-foreground/80">
            {t("fields.vertical")}
          </span>
          <select
            className={[
              "h-11 rounded-landing border border-border bg-surface-elevated px-3 text-sm outline-none focus:border-brand-cobalt focus:ring-2 focus:ring-brand-cobalt/20",
              vertical ? "text-foreground" : "text-muted",
            ].join(" ")}
            name="vertical"
            onChange={(event) => setVertical(event.target.value)}
            required
            value={vertical}
          >
            <option disabled value="">
              {t("placeholders.vertical")}
            </option>
            {demoVerticalIds.map((verticalId) => (
              <option key={verticalId} value={verticalId}>
                {t(`verticals.${verticalId}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 sm:col-span-2">
          <span className="text-xs font-semibold text-foreground/80">
            {t("fields.contact")}
          </span>
          <input
            autoComplete="email"
            className="h-11 rounded-landing border border-border px-3 text-sm outline-none focus:border-brand-cobalt focus:ring-2 focus:ring-brand-cobalt/20"
            name="contact"
            placeholder={t("placeholders.contact")}
            required
            type="text"
          />
        </label>
      </div>
      {statusMessage ? (
        <p
          className={
            state.status === "error"
              ? "mt-4 text-sm font-semibold text-red-600"
              : "mt-4 text-sm font-semibold text-emerald-700"
          }
          role={statusRole}
        >
          {statusMessage}
          {state.status === "error" && whatsappUrl ? (
            <>
              {" "}
              <a
                className="underline underline-offset-2"
                href={whatsappUrl}
                rel="noreferrer"
                target="_blank"
              >
                {t("whatsappFallback")}
              </a>
            </>
          ) : null}
        </p>
      ) : null}
      <button
        className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-landing bg-brand-cobalt text-sm font-bold text-brand-on-navy transition hover:bg-brand-cobalt-hover disabled:cursor-not-allowed disabled:opacity-70"
        disabled={isPending}
        type="submit"
      >
        {isPending ? t("submitting") : t("submit")}
        <IconArrowRight className="size-4" />
      </button>
    </form>
  );
}
