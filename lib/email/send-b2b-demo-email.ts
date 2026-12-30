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

  const subject = `ORICREW demo request — ${payload.company}`;
  const text = [
    "New B2B demo request",
    "",
    `Name: ${payload.name}`,
    `Company: ${payload.company}`,
    `Vertical: ${payload.verticalLabel} (${payload.verticalId})`,
    `Contact: ${payload.contact}`,
    `Locale: ${payload.locale}`,
  ].join("\n");

  const html = `
    <h1>ORICREW B2B demo request</h1>
    <ul>
      <li><strong>Name:</strong> ${escapeHtml(payload.name)}</li>
      <li><strong>Company:</strong> ${escapeHtml(payload.company)}</li>
      <li><strong>Vertical:</strong> ${escapeHtml(payload.verticalLabel)} (${escapeHtml(payload.verticalId)})</li>
      <li><strong>Contact:</strong> ${escapeHtml(payload.contact)}</li>
      <li><strong>Locale:</strong> ${escapeHtml(payload.locale)}</li>
    </ul>
  `;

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
