import type { Metadata } from "next";
import { profilUsaha } from "@/content/profil";
import { labelKategori, type Produk } from "@/content/produk";

export function buildPageMetadata({
  title,
  description,
  path = "/",
  image = "/images/hero-mebel.jpg",
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
}): Metadata {
  const url = new URL(path, profilUsaha.urlSitus).toString();
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: profilUsaha.nama,
      locale: "id_ID",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 675,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: profilUsaha.nama,
    description: profilUsaha.deskripsiSingkat,
    url: profilUsaha.urlSitus,
    telephone: `+${profilUsaha.whatsappNomor}`,
    email: profilUsaha.email,
    image: `${profilUsaha.urlSitus}/images/hero-mebel.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: profilUsaha.alamatLengkap,
      addressLocality: profilUsaha.kota,
      addressRegion: profilUsaha.provinsi,
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: profilUsaha.koordinat.lat,
      longitude: profilUsaha.koordinat.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    sameAs: [
      profilUsaha.mediaSosial.instagram,
      profilUsaha.mediaSosial.facebook,
    ],
  };
}

export function buildProductJsonLd(produk: Produk) {
  const url = `${profilUsaha.urlSitus}/produk/${produk.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: produk.nama,
    description: produk.deskripsi,
    category: labelKategori[produk.kategori],
    material: produk.jenisKayu,
    image: produk.foto.map((item) => `${profilUsaha.urlSitus}${item.src}`),
    brand: {
      "@type": "Brand",
      name: profilUsaha.nama,
    },
    offers:
      typeof produk.harga === "number"
        ? {
            "@type": "Offer",
            url,
            priceCurrency: "IDR",
            price: produk.harga,
            availability: "https://schema.org/MadeToOrder",
            seller: {
              "@type": "Organization",
              name: profilUsaha.nama,
            },
          }
        : {
            "@type": "Offer",
            url,
            availability: "https://schema.org/MadeToOrder",
            seller: {
              "@type": "Organization",
              name: profilUsaha.nama,
            },
          },
  };
}
