import type { Metadata } from 'next';
import React from 'react';

import StoreProvider from '@/app/StoreProvider';
import { Toaster } from 'react-hot-toast';
import '@/styles/globals.css';
import { inter, dmSans, zenDots } from '@/styles/fonts';
import { LanguageProvider } from '@/context/LanguageContext';
import AnalyticsScripts from '@/components/analytics/AnalyticsScripts';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://marketplace-easybuy-project-phi.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'EasyBuy — Український маркетплейс крафтових брендів та товарів',
    template: '%s | EasyBuy',
  },
  description:
    'Купуйте напряму в перевірених українських брендів одягу, аксесуарів і декору в 4 кроки без обов’язкової реєстрації. Bilingual UA/EN marketplace with fast guest checkout.',
  openGraph: {
    type: 'website',
    siteName: 'EasyBuy',
    title: 'EasyBuy — Маркетплейс українських брендів і крафту',
    description:
      'Прямі покупки в перевірених українських брендів без обов’язкової реєстрації. Швидкий 4-кроковий чекаут.',
    locale: 'uk_UA',
    alternateLocale: ['en_US'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EasyBuy — Маркетплейс українських брендів і крафту',
    description:
      'Купуйте напряму в перевірених українських брендів у 4 кроки без реєстрації.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${dmSans.variable} ${zenDots.variable}`}>
        <LanguageProvider>
          <StoreProvider>{children}</StoreProvider>
        </LanguageProvider>
        <Toaster />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
