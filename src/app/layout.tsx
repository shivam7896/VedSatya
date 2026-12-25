import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE_CONFIG } from '@/config/site';

export const metadata: Metadata = {
  title: `${SITE_CONFIG.brand.name} — ${SITE_CONFIG.product.name} (${SITE_CONFIG.brand.tagline})`,
  description:
    'VedSatya Pharmaceuticals S.P.R Capsule — Ayurvedic proprietary formulation experience exploring sciatica anatomy, Nagabala & Kali Mirch, and everyday mobility.',
};

export const viewport: Viewport = {
  themeColor: '#06142B',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-forest-dark text-ink-primary selection:bg-gold/30 selection:text-ink-primary">
        {children}
      </body>
    </html>
  );
}
