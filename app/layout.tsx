import type { Metadata } from "next";
import { Poppins, Fraunces, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "../lib/i18n";
import "./globals.css";

// Body — Poppins (sama dengan portfolio)
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-body",
});

// Heading — Fraunces, serif editorial (sama dengan portfolio)
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

// Label kickers — JetBrains Mono
const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

const siteUrl = "https://ngodingin-id.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ngodingin.id — Solusi Website untuk UMKM Indonesia",
    template: "%s | ngodingin.id",
  },
  description:
    "Jasa pembuatan website profesional untuk UMKM Indonesia. Tampil lebih terpercaya, raih lebih banyak pelanggan. Konsultasi gratis via WhatsApp.",
  applicationName: "ngodingin.id",
  keywords: [
    "jasa website",
    "website umkm",
    "buat website murah",
    "web developer indonesia",
    "jasa website ciamis",
    "jasa website tasikmalaya",
    "ngodingin",
    "ngodingin.id",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ngodingin.id — Solusi Website untuk UMKM Indonesia",
    description: "Website profesional buat bisnis kamu. Mulai dari Rp 500rb.",
    url: "/",
    siteName: "ngodingin.id",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ngodingin.id — Solusi Website untuk UMKM Indonesia",
    description: "Website profesional buat bisnis kamu. Mulai dari Rp 500rb.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "ngodingin.id",
      alternateName: ["NGODINGIN.IDN", "ngodingin"],
      inLanguage: "id-ID",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#organization`,
      name: "ngodingin.id",
      alternateName: "NGODINGIN.IDN",
      url: `${siteUrl}/`,
      areaServed: [
        { "@type": "City", name: "Ciamis" },
        { "@type": "City", name: "Tasikmalaya" },
        { "@type": "Country", name: "Indonesia" },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${poppins.variable} ${fraunces.variable} ${monoFont.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}