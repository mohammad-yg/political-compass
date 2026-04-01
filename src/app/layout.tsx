import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const iranYekan = localFont({
  src: [
    {
      path: "../../public/assets/fonts/yekan-font/Yekan.woff2",
    },
  ],
  variable: "--font-iran-yekan",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "قطب نمای سیاسی",
  description:
    "با انجام یه آزمون که کمتر از 1 دقیقه از وقتت رو میگیره مختصات افکارت روی قطب نمای سیاسی پیدا کن",
};

export default function RootLayout({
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
