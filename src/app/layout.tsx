import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { LocaleProvider } from "@/lib/locale-context";
import { content } from "@/lib/content";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const { meta } = content.fr;

export const metadata: Metadata = {
  metadataBase: new URL("https://najatouhmou.vercel.app"),
  title: meta.title,
  description: meta.description,
  authors: [{ name: "Najat Oudaoud Ouhmou" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: "/",
    siteName: "Najat Oudaoud Ouhmou",
    type: "website",
    locale: "fr_FR",
    alternateLocale: "en_US",
    images: [{ url: "/najat-profil.jpg", width: 800, height: 800, alt: "Najat Oudaoud Ouhmou" }],
  },
  twitter: {
    card: "summary",
    title: meta.title,
    description: meta.description,
    images: ["/najat-profil.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${inter.variable} ${jakarta.variable} antialiased`}>
      <body className="min-h-dvh">
        <LocaleProvider>{children}</LocaleProvider>
        <Analytics />
      </body>
    </html>
  );
}
