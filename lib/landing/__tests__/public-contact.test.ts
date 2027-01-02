import { afterEach, describe, expect, it } from "vitest";

import {
  formatPublicWhatsappDisplay,
  getPublicContactEmail,
  getPublicWhatsappContact,
  getPublicWhatsappDigits,
} from "@/lib/landing/public-contact";

const originalContactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
const originalWhatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

afterEach(() => {
  if (originalContactEmail === undefined) {
    delete process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  } else {
    process.env.NEXT_PUBLIC_CONTACT_EMAIL = originalContactEmail;
  }

  if (originalWhatsappNumber === undefined) {
    delete process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  } else {
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = originalWhatsappNumber;
  }
});

describe("public contact env", () => {
  it("returns null when NEXT_PUBLIC_CONTACT_EMAIL is unset", () => {
    delete process.env.NEXT_PUBLIC_CONTACT_EMAIL;
    expect(getPublicContactEmail()).toBeNull();
  });

  it("returns trimmed NEXT_PUBLIC_CONTACT_EMAIL when set", () => {
    process.env.NEXT_PUBLIC_CONTACT_EMAIL = "  support@example.com  ";
    expect(getPublicContactEmail()).toBe("support@example.com");
  });

  it("returns null when NEXT_PUBLIC_WHATSAPP_NUMBER is unset", () => {
    delete process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
    expect(getPublicWhatsappDigits()).toBeNull();
    expect(getPublicWhatsappContact("Hola")).toBeNull();
  });

  it("builds wa.me link from digits-only env value", () => {
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = "5491100000000";
    const contact = getPublicWhatsappContact("Demo message");

    expect(contact).not.toBeNull();
    expect(contact?.digits).toBe("5491100000000");
    expect(contact?.url).toContain("https://wa.me/5491100000000");
    expect(contact?.url).toContain(encodeURIComponent("Demo message"));
  });

  it("strips non-digits from NEXT_PUBLIC_WHATSAPP_NUMBER", () => {
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = "+54 9 11 0000-0000";
    expect(getPublicWhatsappDigits()).toBe("5491100000000");
  });
});

describe("formatPublicWhatsappDisplay", () => {
  it("formats Argentine mobile numbers for display", () => {
    expect(formatPublicWhatsappDisplay("5491100000000")).toBe(
      "+54 9 11 0000-0000",
    );
  });

  it("falls back to plus-prefixed digits for other regions", () => {
    expect(formatPublicWhatsappDisplay("15551234567")).toBe("+15551234567");
  });
});
