import { getPublicContactEmail } from "@/lib/landing/public-contact";

export const seoOgImagePath = "/opengraph-image";

export function getSeoContactEmail(): string | undefined {
  return getPublicContactEmail() ?? undefined;
}
