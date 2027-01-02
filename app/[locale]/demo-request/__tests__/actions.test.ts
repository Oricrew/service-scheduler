import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { routing } from "@/i18n/routing";

const sendB2bDemoRequestEmail = vi.fn();
const getTranslations = vi.fn();

vi.mock("@/lib/email/send-b2b-demo-email", () => ({
  sendB2bDemoRequestEmail: (
    ...args: Parameters<typeof sendB2bDemoRequestEmail>
  ) => sendB2bDemoRequestEmail(...args),
}));

vi.mock("next-intl/server", () => ({
  getTranslations: (...args: Parameters<typeof getTranslations>) =>
    getTranslations(...args),
}));

import { submitB2bDemoRequest } from "../actions";
import { initialState } from "../state";

function buildFormData(fields: Record<string, string>) {
  const formData = new FormData();

  for (const [key, value] of Object.entries(fields)) {
    formData.set(key, value);
  }

  return formData;
}

const validFields = {
  locale: "es",
  name: "Test User",
  company: "Example Co",
  vertical: "hvac",
  contact: "user@example.com",
};

beforeEach(() => {
  sendB2bDemoRequestEmail.mockReset();
  getTranslations.mockReset();
  getTranslations.mockResolvedValue((key: string) => `label:${key}`);
});

afterEach(() => {
  vi.clearAllMocks();
});

describe("submitB2bDemoRequest", () => {
  it("returns missing when a required field is empty", async () => {
    const result = await submitB2bDemoRequest(
      initialState,
      buildFormData({ ...validFields, name: "" }),
    );

    expect(result).toEqual({ status: "error", errorKey: "missing" });
    expect(sendB2bDemoRequestEmail).not.toHaveBeenCalled();
  });

  it("returns invalidContact for unusable contact values", async () => {
    const result = await submitB2bDemoRequest(
      initialState,
      buildFormData({ ...validFields, contact: "not-valid" }),
    );

    expect(result).toEqual({ status: "error", errorKey: "invalidContact" });
  });

  it("returns invalidVertical for unknown vertical ids", async () => {
    const result = await submitB2bDemoRequest(
      initialState,
      buildFormData({ ...validFields, vertical: "unknown-vertical" }),
    );

    expect(result).toEqual({ status: "error", errorKey: "invalidVertical" });
  });

  it("falls back to default locale before loading translations", async () => {
    sendB2bDemoRequestEmail.mockResolvedValue("skipped");

    await submitB2bDemoRequest(
      initialState,
      buildFormData({ ...validFields, locale: "xx" }),
    );

    expect(getTranslations).toHaveBeenCalledWith({
      locale: routing.defaultLocale,
      namespace: "Home.form.verticals",
    });
    expect(sendB2bDemoRequestEmail).toHaveBeenCalledWith(
      expect.objectContaining({ locale: routing.defaultLocale }),
    );
  });

  it("returns success with skipped delivery when email is not configured", async () => {
    sendB2bDemoRequestEmail.mockResolvedValue("skipped");

    const result = await submitB2bDemoRequest(
      initialState,
      buildFormData(validFields),
    );

    expect(result).toEqual({ status: "success", delivery: "skipped" });
  });

  it("returns delivery error when send fails", async () => {
    sendB2bDemoRequestEmail.mockResolvedValue("failed");

    const result = await submitB2bDemoRequest(
      initialState,
      buildFormData(validFields),
    );

    expect(result).toEqual({ status: "error", errorKey: "delivery" });
  });
});
