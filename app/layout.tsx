import { Inter } from "next/font/google";
import { getLocale } from "next-intl/server";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html className={inter.variable} lang={locale}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
