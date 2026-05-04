import type { Metadata } from 'next';
import localFont from 'next/font/local';

import './globals.css';
import { InitClient } from '@/src/lib/init-client';

const iranYekan = localFont({
  src: [
    {
      path: '../../public/assets/fonts/yekan-font/Yekan.woff2',
    },
  ],
  variable: '--font-iran-yekan',
  display: 'swap',
  preload: true,
});

export const metadata: Metadata = {
  title: 'قطب نمای سیاسی',
  description:
    'با انجام یه آزمون که کمتر از 1 دقیقه از وقتت رو میگیره مختصات افکارت روی قطب نمای سیاسی پیدا کن',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      dir="rtl"
      lang="fa"
      className={`${iranYekan.variable} h-full antialiased`}
    >
      <InitClient />
      <body className="h-full max-w-lg mx-auto">
        <div className="p-3 relative">{children}</div>
      </body>
    </html>
  );
}
