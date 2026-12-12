"use client";

import { usePathname } from "next/navigation";
import { getProdukBySlug } from "@/content/produk";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { buildProdukWhatsAppMessage } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const pathname = usePathname();

  let pesan =
    "Halo Pak Sugiono, saya melihat website Mebel Kayu Pak Sugiono dan ingin bertanya mengenai produk mebel.";
  let trackingLabel = pathname || "/";

  if (pathname.startsWith("/produk/")) {
    const slug = pathname.replace("/produk/", "").split("/")[0];
    const produk = getProdukBySlug(slug);
    if (produk) {
      pesan = buildProdukWhatsAppMessage(produk.nama);
      trackingLabel = produk.slug;
    }
  } else if (pathname === "/pesan-custom") {
    pesan =
      "Halo Pak Sugiono, saya ingin konsultasi pembuatan mebel kayu custom sesuai ukuran ruangan saya.";
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      <WhatsAppLink
        message={pesan}
        trackingLocation="floating_button"
        trackingLabel={trackingLabel}
        ariaLabel="Tanya lewat WhatsApp"
        className="flex items-center gap-2.5 rounded-full bg-whatsapp px-4 py-3 text-sm font-semibold text-white shadow-lg ring-2 ring-white/80 transition-transform hover:-translate-y-0.5 hover:bg-whatsapp-dark"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">Tanya via WhatsApp</span>
      </WhatsAppLink>
    </div>
  );
}
