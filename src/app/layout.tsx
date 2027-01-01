import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Kept in the repo: Google Fonts sometimes returns URLs that crash Next 15's
// build-time downloader (vercel/next.js#99114).
const grotesk = localFont({ src: "./fonts/space-grotesk.woff2", variable: "--font-grotesk", weight: "400 700" });
const mono = localFont({ src: "./fonts/dm-mono.woff2", variable: "--font-dm-mono", weight: "400" });

const description = "Software Engineering and AI at the University of Guelph. Full-stack applications, AI agents and distributed systems.";

export const metadata: Metadata = {
  metadataBase: new URL("https://yashgandhiportfoliowebsite.ca"),
  title: "Yash Gandhi",
  description,
  openGraph: { title: "Yash Gandhi", description, url: "/", type: "website" },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${grotesk.variable} ${mono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
