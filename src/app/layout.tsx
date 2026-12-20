import { Suspense } from "react";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { GrowthAnalytics } from "@/components/GrowthAnalytics";
import { quicksand } from "./fonts";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  return { title: t("title"), description: t("description") };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const messages = await getMessages();

  return (
    <html lang="en" dir="ltr" className={`${quicksand.variable} antialiased`}>
      <body>
        <NextIntlClientProvider messages={messages}>{children}<Suspense fallback={null}><GrowthAnalytics /></Suspense></NextIntlClientProvider>
      </body>
    </html>
  );
}
