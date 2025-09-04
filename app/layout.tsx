import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Resilience Rituals - Daily habits for a stronger mind, onchain',
  description: 'Build emotional resilience through daily practice, progress tracking, and personalized activities on Base.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="gradient-bg">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
