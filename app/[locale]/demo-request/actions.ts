"use server";

import { getTranslations } from "next-intl/server";

import { sendB2bDemoRequestEmail } from "@/lib/email/send-b2b-demo-email";
import { resolveB2bDemoFormLocale } from "@/lib/landing/resolve-form-locale";
import { isDemoVerticalId } from "@/lib/landing/verticals";

import type { B2bDemoFormState } from "./state";

const contactPattern = /^(?:[^\s@]+@[^\s@]+\.[^\s@]+|[+()\d\s.-]{6,})$/;

function getTrimmedField(formData: FormData, field: string) {
  const value = formData.get(field);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitB2bDemoRequest(
  _previousState: B2bDemoFormState,
  formData: FormData,
): Promise<B2bDemoFormState> {
  const localeRaw = getTrimmedField(formData, "locale");
  const name = getTrimmedField(formData, "name");
  const company = getTrimmedField(formData, "company");
  const verticalRaw = getTrimmedField(formData, "vertical");
  const contact = getTrimmedField(formData, "contact");

  if (!name || !company || !verticalRaw || !contact || !localeRaw) {
    return { status: "error", errorKey: "missing" };
  }

  if (!contactPattern.test(contact)) {
    return { status: "error", errorKey: "invalidContact" };
  }

  if (!isDemoVerticalId(verticalRaw)) {
    return { status: "error", errorKey: "invalidVertical" };
  }

  const locale = resolveB2bDemoFormLocale(localeRaw);
  const t = await getTranslations({
    locale,
    namespace: "Home.form.verticals",
  });
  const verticalLabel = t(verticalRaw);

  const delivery = await sendB2bDemoRequestEmail({
    name,
    company,
    verticalId: verticalRaw,
    verticalLabel,
    contact,
    locale,
  });

  if (delivery === "failed") {
    return { status: "error", errorKey: "delivery" };
  }

  return {
    status: "success",
    delivery: delivery === "skipped" ? "skipped" : "sent",
  };
}
