import type { Metadata } from 'next';
import Script from 'next/script';
import { DESCRIPTION, NAME, SITE_URL, TITLE } from './data/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${NAME}` },
  description: DESCRIPTION,
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  publisher: NAME,
  robots: {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large',
    'max-snippet': -1,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: NAME,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    site: '@softwareengng',
    creator: '@softwareengng',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
        {/* Sabilytics page views. Tracks client-side route changes on its own. */}
        <Script
          async
          src="https://www.sabilytics.com/script.js"
          data-site="5gt53bc4fhyc"
          data-domain="pelumiisola.tech"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
