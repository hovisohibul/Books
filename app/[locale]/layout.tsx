import React from "react";
import { NextIntlClientProvider } from "next-intl";

interface IRoot {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function RootLayout({
  children,
  params,
}: Readonly<IRoot>) {
  const { locale } = await params;

  return (
    <NextIntlClientProvider locale={locale}>{children}</NextIntlClientProvider>
  );
}
