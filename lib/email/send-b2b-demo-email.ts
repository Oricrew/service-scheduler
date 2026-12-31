import { getTranslations } from "next-intl/server";
import { Resend } from "resend";

import type { DemoVerticalId } from "@/lib/landing/verticals";
import { getPublicContactEmail } from "@/lib/landing/public-contact";

import { escapeHtml, getEmailConfig } from "./shared";

export type B2bDemoEmailPayload = {
  name: string;
  company: string;
  verticalId: DemoVerticalId;
  verticalLabel: string;
  contact: string;
  locale: string;
};

export type B2bDemoEmailResult = "sent" | "skipped" | "failed";

export function sanitizeCompanyForEmailSubject(company: string): string {
  return company.replace(/[\r\n]+/g, " ").trim();
}

export async function sendB2bDemoRequestEmail(
  payload: B2bDemoEmailPayload,
): Promise<B2bDemoEmailResult> {
  const config = getEmailConfig();
  const recipient = getPublicContactEmail();

  if (!recipient) {
    console.error(
      "B2B demo request email skipped: NEXT_PUBLIC_CONTACT_EMAIL is not configured.",
      {
        company: payload.company,
        contact: payload.contact,
      },
    );
    return "skipped";
  }

  if (!config) {
    console.error(
      "B2B demo request email skipped: RESEND_API_KEY, EMAIL_FROM, or NEXT_PUBLIC_APP_URL is not configured.",
      {
        company: payload.company,
        contact: payload.contact,
      },
    );
    return "skipped";
  }

  const t = await getTranslations({
    locale: payload.locale,
    namespace: "B2bDemoRequestEmail",
  });
  const safeCompany = sanitizeCompanyForEmailSubject(payload.company);
  const subject = t("subject", { company: safeCompany });
  const text = [
    t("heading"),
    "",
    `${t("name")}: ${payload.name}`,
    `${t("company")}: ${payload.company}`,
    `${t("vertical")}: ${payload.verticalLabel} (${payload.verticalId})`,
    `${t("contact")}: ${payload.contact}`,
    `${t("locale")}: ${payload.locale}`,
  ].join("\n");

  const html = [
    `<h1>${escapeHtml(t("heading"))}</h1>`,
    "<ul>",
    `<li><strong>${escapeHtml(t("name"))}:</strong> ${escapeHtml(payload.name)}</li>`,
    `<li><strong>${escapeHtml(t("company"))}:</strong> ${escapeHtml(payload.company)}</li>`,
    `<li><strong>${escapeHtml(t("vertical"))}:</strong> ${escapeHtml(payload.verticalLabel)} (${escapeHtml(payload.verticalId)})</li>`,
    `<li><strong>${escapeHtml(t("contact"))}:</strong> ${escapeHtml(payload.contact)}</li>`,
    `<li><strong>${escapeHtml(t("locale"))}:</strong> ${escapeHtml(payload.locale)}</li>`,
    "</ul>",
  ].join("");

  try {
    const resend = new Resend(config.apiKey);
    const { error } = await resend.emails.send({
      from: config.from,
      to: recipient,
      replyTo: payload.contact.includes("@") ? payload.contact : undefined,
      subject,
      text,
      html,
    });

    if (error) {
      console.error("B2B demo request email failed:", error);
      return "failed";
    }

    return "sent";
  } catch (error) {
    console.error("B2B demo request email failed:", error);
    return "failed";
  }
}
