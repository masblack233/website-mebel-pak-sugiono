import type { MetadataRoute } from "next";
import { daftarProduk } from "@/content/produk";
import { profilUsaha } from "@/content/profil";

const LAST_MODIFIED = new Date("2026-12-11T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = profilUsaha.urlSitus;

  const ruteUtama: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/produk`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/galeri`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/pesan-custom`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tentang`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/kontak`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const ruteProduk: MetadataRoute.Sitemap = daftarProduk.map((produk) => ({
    url: `${baseUrl}/produk/${produk.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...ruteUtama, ...ruteProduk];
}
