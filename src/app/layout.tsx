import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Kept in the repo: Google Fonts sometimes returns URLs that crash Next 15's
// build-time downloader (vercel/next.js#99114).
const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-display",
  weight: "400 700",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--font-jetbrains-mono",
  weight: "400 500",
});

const ebGaramond = localFont({
  src: "./fonts/eb-garamond.woff2",
  variable: "--font-serif",
  weight: "500 700",
  adjustFontFallback: "Times New Roman",
});

const fraunces = localFont({
  src: "./fonts/fraunces.woff2",
  variable: "--font-fraunces",
  weight: "400 600",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  title: "Yash Gandhi — Portfolio",
  description: "CS · Finance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${ebGaramond.variable} ${fraunces.variable} antialiased`}
      >
        <div className="site-bg" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
