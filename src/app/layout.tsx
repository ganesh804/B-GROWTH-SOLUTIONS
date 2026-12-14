import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CookieBanner from '@/components/common/CookieBanner';
import BackToTop from '@/components/common/BackToTop';
import IntroAnimation from '@/components/common/IntroAnimation';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: {
    default: 'B Growth Solutions | We Build Brands That Grow',
    template: '%s | B Growth Solutions',
  },
  description: 'Full-service digital solutions and technology company delivering Web & App Development, Branding, UI/UX, Video Production, SEO, AI Agents & n8n Automation.',
  keywords: ['Web Development', 'App Development', 'UI/UX Design', 'Logo Design', 'Video Production', 'AI Agents', 'n8n Automation', 'Digital Marketing', 'SEO', 'B Growth Solutions'],
  authors: [{ name: 'B Growth Solutions Team' }],
  creator: 'B Growth Solutions',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'http://localhost:3000',
    title: 'B Growth Solutions | We Build Brands That Grow',
    description: 'Full-service digital solutions and technology company — Web & App Development, Branding, UI/UX, Video Production, AI Agents & n8n Automation.',
    siteName: 'B Growth Solutions',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'B Growth Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'B Growth Solutions | We Build Brands That Grow',
    description: 'Full-service digital solutions and technology company for Web & App Development, Branding, UI/UX, Video Production, AI Agents & n8n Automation.',
    images: ['/logo.png'],
  },
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`} suppressHydrationWarning>
      <head>
        {/*
          Inline sync script — runs before ANY paint.
          If the user has already seen the intro, immediately mark the HTML element
          so CSS can hide the overlay without any flash.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(sessionStorage.getItem('bg_intro_v4')){document.documentElement.setAttribute('data-intro-done','1');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#0B1420] antialiased selection:bg-[#1853CF] selection:text-white" suppressHydrationWarning>
        <IntroAnimation />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}

