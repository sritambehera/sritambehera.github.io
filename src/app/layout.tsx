import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { PORTFOLIO } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${PORTFOLIO.domain}`),
  title: `${PORTFOLIO.name} — ${PORTFOLIO.role}`,
  description: `${PORTFOLIO.name}: ${PORTFOLIO.headline}`,
  openGraph: {
    title: `${PORTFOLIO.name} — ${PORTFOLIO.role}`,
    description: PORTFOLIO.headline,
    url: `https://${PORTFOLIO.domain}`,
    siteName: PORTFOLIO.domain,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${PORTFOLIO.name} — ${PORTFOLIO.role}`,
    description: PORTFOLIO.headline,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased selection:bg-emerald-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
