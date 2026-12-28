import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "../lib/i18n";
import "./globals.css";

const siteUrl = "https://ngodingin-id.vercel.app";

const title = "Jasa Pembuatan Website Profesional untuk UMKM & Bisnis | Ngodingin.id";
const description =
  "Jasa pembuatan website profesional untuk UMKM, sekolah, dan bisnis: company profile, landing page, dan sistem informasi. Melayani Indonesia, Ciamis, dan Tasikmalaya. Konsultasi gratis via WhatsApp.";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Ngodingin.id",
  },
  description,
  applicationName: "Ngodingin.id",
  keywords: [
    "jasa pembuatan website",
    "jasa pembuatan website profesional",
    "jasa website UMKM",
    "jasa website Ciamis",
    "jasa pembuatan website Ciamis",
    "jasa website Tasikmalaya",
    "jasa pembuatan website Tasikmalaya",
    "jasa website bisnis",
    "jasa company profile",
    "jasa landing page",
    "jasa pembuatan sistem informasi",
  ],
  authors: [{ name: "Ngodingin.id", url: siteUrl }],
  creator: "Ngodingin.id",
  publisher: "Ngodingin.id",
  alternates: {
    canonical: `${siteUrl}/`,
    languages: {
      "id-ID": `${siteUrl}/`,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: `${siteUrl}/`,
    siteName: "Ngodingin.id",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "Services",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "Ngodingin.id",
      alternateName: ["ngodingin.id", "NGODINGIN.IDN", "ngodingin"],
      inLanguage: "id-ID",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#organization`,
      name: "Ngodingin.id",
      alternateName: ["ngodingin.id", "NGODINGIN.IDN"],
      url: `${siteUrl}/`,
      description:
        "Jasa pembuatan website profesional untuk UMKM, sekolah, dan bisnis: company profile, landing page, dan sistem informasi.",
      inLanguage: "id-ID",
      image: `${siteUrl}/logo/logo.jpeg`,
      founder: {
        "@type": "Person",
        name: "Chandra Wahyu Wijaya",
        sameAs: [
          "https://linkedin.com/in/chandra-wahyu-wijaya",
          "https://www.instagram.com/___chandraw/",
        ],
      },
      areaServed: [
        { "@type": "City", name: "Ciamis" },
        { "@type": "City", name: "Tasikmalaya" },
        { "@type": "Country", name: "Indonesia" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Layanan pembuatan website",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Jasa Company Profile",
              description:
                "Website company profile untuk menampilkan profil, layanan, dan portofolio bisnis dalam satu tempat.",
              areaServed: { "@type": "Country", name: "Indonesia" },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Jasa Website Sekolah & Instansi / Sistem Informasi",
              description:
                "Website resmi sekolah dan instansi dengan manajemen berita, galeri, data guru dan siswa, serta dashboard admin.",
              areaServed: { "@type": "Country", name: "Indonesia" },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Jasa Landing Page",
              description:
                "Halaman fokus untuk campaign, promo, booking service, atau peluncuran produk baru.",
              areaServed: { "@type": "Country", name: "Indonesia" },
            },
          },
        ],
      },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: `${siteUrl}/`,
      name: title,
      description,
      inLanguage: "id-ID",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#organization` },
      primaryImageOfPage: { "@id": `${siteUrl}/#hero-image` },
    },
    {
      "@type": "ImageObject",
      "@id": `${siteUrl}/#hero-image`,
      url: `${siteUrl}/images/desaind-hero.png`,
      caption: "Tim Ngodingin.id siap membantu pembuatan website bisnis kamu",
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Berapa lama website selesai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tergantung paket yang dipilih. Paket Mahasiswa selesai dalam ≤ 1 minggu, paket Standar ≤ 3 minggu, dan paket Profesional tergantung fitur. Durasi bisa lebih cepat tergantung kelengkapan materi dari kamu.",
          },
        },
        {
          "@type": "Question",
          name: "Apakah bisa cicil atau nego harga?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Bisa. Khusus paket Mahasiswa harga sangat fleksibel dan bisa cicil. Untuk paket lain silakan konsultasi dulu via WhatsApp — kami terbuka untuk diskusi.",
          },
        },
        {
          "@type": "Question",
          name: "Revisi itu maksudnya gimana?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Revisi adalah perubahan desain atau konten setelah website selesai dibuat. Jumlah revisi sesuai paket — Mahasiswa 2x, Standar 3x, Profesional unlimited. Satu sesi revisi bisa mencakup beberapa perubahan sekaligus.",
          },
        },
        {
          "@type": "Question",
          name: "Apakah kamu perlu menyiapkan materi sendiri?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Iya, kamu perlu menyiapkan teks konten, foto, dan logo bisnis kamu. Kami akan bantu susun dan desainnya. Kalau belum punya foto, kami bisa bantu cari alternatif foto dari library gratis.",
          },
        },
        {
          "@type": "Question",
          name: "Domain dan hosting diurus sendiri atau bantu setup?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Kami bantu setup semuanya dari awal sampai website live. Paket Standar dan Profesional sudah termasuk domain dan hosting 1 tahun. Paket Mahasiswa bisa ditambahkan dengan biaya terpisah.",
          },
        },
        {
          "@type": "Question",
          name: "Setelah website jadi, siapa yang maintenance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Kami menyediakan support pasca-launch via WhatsApp. Untuk update konten kecil-kecilan biasanya bisa kami bantu gratis. Untuk perubahan besar bisa didiskusikan terpisah.",
          },
        },
        {
          "@type": "Question",
          name: "Teknologi apa yang dipakai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Kami pakai Next.js atau Laravel tergantung kebutuhan. Semua website dioptimasi untuk kecepatan loading, SEO dasar, dan tampil sempurna di semua perangkat.",
          },
        },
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
    <html lang="id" className={sans.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
