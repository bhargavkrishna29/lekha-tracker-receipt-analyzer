import type { Metadata } from 'next';

// Lekha Tracker lives under /lekha-tracker. The company home page is app/page.tsx.
export const metadata: Metadata = {
  title: 'Lekha Tracker — Receipt Analyzer',
  description:
    'Upload receipts, track spending, and get AI-powered insights on your expenses. Sign up free.',
  alternates: { canonical: '/lekha-tracker' },
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Lekha Tracker',
    description: 'Upload receipts, track spending, and get AI-powered insights.',
    images: [{ url: '/logo.png', width: 1024, height: 1024, alt: 'Lekha Tracker Logo' }],
    type: 'website',
    url: '/lekha-tracker',
  },
  twitter: {
    card: 'summary',
    title: 'Lekha Tracker',
    description: 'Upload receipts, track spending, and get AI-powered insights.',
    images: ['/logo.png'],
  },
};

export default function LekhaTrackerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
