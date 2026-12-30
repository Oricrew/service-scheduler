import { describe, expect, it } from "vitest";

import { sanitizeCompanyForEmailSubject } from "@/lib/email/send-b2b-demo-email";

describe("sanitizeCompanyForEmailSubject", () => {
  it("removes line breaks from company names used in subjects", () => {
    expect(sanitizeCompanyForEmailSubject("Acme\r\nInjection")).toBe(
      "Acme Injection",
    );
    expect(sanitizeCompanyForEmailSubject("  Multi\nLine  ")).toBe(
      "Multi Line",
    );
  });
});
