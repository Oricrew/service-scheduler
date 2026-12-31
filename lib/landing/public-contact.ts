import { buildWhatsappUrl } from "@/lib/whatsapp";

export function getPublicContactEmail(): string | null {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  return email || null;
}

export function getPublicWhatsappDigits(): string | null {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();

  if (!raw) {
    return null;
  }

  const digits = raw.replace(/\D/g, "");
  return digits || null;
}

/** Human-readable label for UI (derived from configured digits only). */
export function formatPublicWhatsappDisplay(digits: string): string {
  if (digits.startsWith("54") && digits.length >= 12) {
    const national = digits.slice(2);

    if (national.startsWith("9") && national.length >= 10) {
      const area = national.slice(1, 3);
      const rest = national.slice(3);
      const split =
        rest.length > 4
          ? `${rest.slice(0, rest.length - 4)}-${rest.slice(-4)}`
          : rest;
      return `+54 9 ${area} ${split}`;
    }

    return `+54 ${national}`;
  }

  return `+${digits}`;
}

export type PublicWhatsappContact = {
  digits: string;
  displayNumber: string;
  url: string;
};

export function getPublicWhatsappContact(
  prefillMessage: string,
): PublicWhatsappContact | null {
  const digits = getPublicWhatsappDigits();

  if (!digits) {
    return null;
  }

  return {
    digits,
    displayNumber: formatPublicWhatsappDisplay(digits),
    url: buildWhatsappUrl({ phone: digits, message: prefillMessage }),
  };
}
