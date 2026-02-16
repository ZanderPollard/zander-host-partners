import type { Metadata } from 'next';
import './globals.css';
import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.zandercohost.com'),
  title: {
    default: 'Zander Pollard Co-Hosting | Austin Airbnb Co-Host',
    template: '%s | Zander Pollard Co-Hosting'
  },
  description:
    'Friendly and reliable co-hosting support for Austin Airbnb and short-term rental owners. Fast guest messaging, cleaner coordination, and better guest experiences.',
  openGraph: {
    title: 'Zander Pollard Co-Hosting',
    description:
      'Professional co-hosting support for Airbnb, VRBO, Booking.com, and direct booking hosts in Austin.',
    type: 'website',
    locale: 'en_US',
    url: 'https://www.zandercohost.com',
    siteName: 'Zander Pollard Co-Hosting'
  },
  alternates: {
    canonical: '/'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
