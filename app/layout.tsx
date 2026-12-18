import type { Metadata } from 'next';
import { Inter, Noto_Sans_Devanagari } from 'next/font/google';
import { LanguageProvider } from '@/components/i18n/LanguageContext';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { MobileBottomBar } from '@/components/layout/MobileBottomBar';
import { RequestDrawer } from '@/components/layout/RequestDrawer';
import { RequestDrawerProvider } from '@/components/layout/RequestDrawerContext';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { StorageWarningBanner } from '@/components/layout/StorageWarningBanner';
import { BUSINESS } from '@/config/business';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-devanagari',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: `${BUSINESS.name} (${BUSINESS.hindiName}) — ${BUSINESS.city}`,
    template: `%s | ${BUSINESS.name}`,
  },
  description: `${BUSINESS.name}, ${BUSINESS.city}, ${BUSINESS.state}. Laptops, printers, CCTV cameras, PC components, repairs & on-site installations.`,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} (${BUSINESS.hindiName}) — ${BUSINESS.city}`,
    description: `${BUSINESS.name} in ${BUSINESS.city}, ${BUSINESS.state}. Retail IT hardware, repairs, CCTV & networking installation.`,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ComputerStore',
  name: BUSINESS.name,
  alternateName: BUSINESS.hindiName,
  url: BUSINESS.siteUrl,
  telephone: [...BUSINESS.phones],
  hasMap: BUSINESS.mapsUrl,
  openingHours: 'Mo-Su 10:00-22:00',
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS.address,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.state,
    postalCode: BUSINESS.postalCode,
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: BUSINESS.geo.latitude,
    longitude: BUSINESS.geo.longitude,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${notoDevanagari.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <LanguageProvider>
          <RequestDrawerProvider>
            <AnnouncementBar />
            <SiteHeader />
            <StorageWarningBanner />
            <main id="main-content" className="flex-1 pb-16 md:pb-0">
              {children}
            </main>
            <SiteFooter />
            <MobileBottomBar />
            <RequestDrawer />
          </RequestDrawerProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
