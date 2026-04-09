import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/lib/i18n/config";
import { FloatingContactAssistant } from "@/components/site/floating-contact-assistant";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "KWG Industrial",
  description: "Multilingual industrial company website powered by Next.js and Supabase.",
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale as Locale} messages={messages}>
      <div className={`${manrope.variable} ${playfair.variable} bg-[#f3f7f4] text-[#17362f] antialiased`}>
        {children}
        <FloatingContactAssistant />
      </div>
    </NextIntlClientProvider>
  );
}
