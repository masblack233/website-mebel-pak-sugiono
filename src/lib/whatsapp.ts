import { profilUsaha } from "@/content/profil";

/**
 * Membangun tautan WhatsApp `https://wa.me/<nomor>?text=<pesan>` yang aman di Android, iOS, dan desktop.
 */
export function buildWhatsAppUrl(pesan: string): string {
  const nomor = profilUsaha.whatsappNomor.replace(/[^0-9]/g, "");
  const encodedText = encodeURIComponent(pesan.trim());
  return `https://wa.me/${nomor}?text=${encodedText}`;
}

export function buildProdukWhatsAppMessage(namaProduk: string): string {
  return `Halo Pak Sugiono, saya tertarik dengan produk *${namaProduk}* di website. Boleh minta info detail ketersediaan, estimasi pengerjaan, dan ongkos kirim ke kota saya?`;
}

export function buildCustomWhatsAppMessage(params: {
  jenisPerabot: string;
  jenisKayu: string;
  ukuran: string;
  kotaKirim: string;
  catatan?: string;
}): string {
  const lines = [
    "Halo Pak Sugiono, saya ingin konsultasi *pesanan mebel custom*:",
    `- Jenis perabot: ${params.jenisPerabot}`,
    `- Pilihan kayu: ${params.jenisKayu}`,
    `- Perkiraan ukuran: ${params.ukuran || "Belum ditentukan"}`,
    `- Kota tujuan kirim: ${params.kotaKirim || "Belum diisi"}`,
  ];
  if (params.catatan?.trim()) {
    lines.push(`- Catatan tambahan: ${params.catatan.trim()}`);
  }
  lines.push("Mohon info perkiraan biaya dan waktu pengerjaannya. Terima kasih.");
  return lines.join("\n");
}

export function buildKontakWhatsAppMessage(params: {
  nama: string;
  kota: string;
  topik: string;
  pesan: string;
}): string {
  const lines = [
    `Halo Pak Sugiono, saya *${params.nama || "Calon Pembeli"}*${params.kota ? ` dari ${params.kota}` : ""}.`,
    `Topik: ${params.topik}`,
    params.pesan,
  ];
  return lines.filter(Boolean).join("\n");
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Mencatat klik tombol WhatsApp sebagai event konversi bila GA4 aktif (PRD FR-53).
 */
export function trackWhatsAppClick(lokasi: string, label?: string): void {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "klik_whatsapp", {
      event_category: "konversi",
      event_label: label ? `${lokasi} - ${label}` : lokasi,
    });
  }
}
