import { B2bLanding } from "@/components/landing/b2b-landing";
import { routing } from "@/i18n/routing";
import { getHomeJsonLd, JsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

type Locale = (typeof routing.locales)[number];

export const generateMetadata = pageMetadata({ pageId: "home", path: "" });

export default async function Home({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const currentLocale = locale as Locale;
  const jsonLd = await getHomeJsonLd(currentLocale);

  return (
    <>
      <JsonLd data={jsonLd} />
      <B2bLanding locale={currentLocale} />
    </>
  );
}
