import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { profilUsaha } from "@/content/profil";
import { buildLocalBusinessJsonLd } from "@/lib/seo";
import "./globals.css";

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

const fraunces = localFont({
  src: "./fonts/fraunces-latin.woff2",
  variable: "--font-fraunces",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profilUsaha.urlSitus),
  title: {
    default: `${profilUsaha.nama} | Pengrajin Mebel Kayu Solid ${profilUsaha.kota}`,
    template: `%s | ${profilUsaha.nama}`,
  },
  description: profilUsaha.deskripsiSingkat,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: profilUsaha.nama,
    title: `${profilUsaha.nama} | Pengrajin Mebel Kayu Solid`,
    description: profilUsaha.deskripsiSingkat,
    images: [
      {
        url: "/images/hero-mebel.jpg",
        width: 1344,
        height: 756,
        alt: `${profilUsaha.nama} - Set Meja Makan Kayu Jati`,
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const localBusinessJsonLd = buildLocalBusinessJsonLd();

  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#konten-utama"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-wood focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Langsung ke konten utama
        </a>

        <Header />

        <main id="konten-utama" className="flex-1">
          {children}
        </main>

        <Footer />
        <FloatingWhatsApp />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />

        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
