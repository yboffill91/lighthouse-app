import type { Metadata } from 'next';
import './globals.css';
import { bodyFont, cn } from '@/lib';

export const metadata: Metadata = {
  title: 'Tamer Digital SEO GMB Tools',
  description: 'Deeply analize your web SEO to success in a digital world',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className={cn('antialiased', bodyFont.className)}>{children}</body>
    </html>
  );
}
