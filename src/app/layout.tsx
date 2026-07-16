import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://najatouhmou.vercel.app"),
  title: {
    default: "Najat Oudaoud Ouhmou — Data Science & Full-stack",
    template: "%s · Najat Oudaoud Ouhmou",
  },
  description:
    "Portfolio of Najat Oudaoud Ouhmou — engineering student in Data Science, Big Data & AI at ENSIASD Morocco, with a full-stack background in Java/Spring, Flutter, and Python.",
  keywords: [
    "Najat Oudaoud Ouhmou",
    "Data Science",
    "Machine Learning",
    "Full-stack",
    "Spring Boot",
    "Flutter",
    "ENSIASD",
    "Morocco",
    "Portfolio",
  ],
  authors: [{ name: "Najat Oudaoud Ouhmou" }],
  creator: "Najat Oudaoud Ouhmou",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Najat Oudaoud Ouhmou — Data Science & Full-stack",
    description:
      "Engineering student in Data Science, Big Data & AI at ENSIASD Morocco, with a full-stack background. Available for a June–July internship.",
    url: "/",
    siteName: "Najat Oudaoud Ouhmou",
    type: "website",
    locale: "fr_FR",
    alternateLocale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Najat Oudaoud Ouhmou — Data Science & Full-stack",
    description:
      "Engineering student in Data Science, Big Data & AI at ENSIASD Morocco. Available for a June–July internship.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
