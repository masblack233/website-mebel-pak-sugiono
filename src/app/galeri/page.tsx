import { daftarGaleri } from "@/content/galeri";
import { buildPageMetadata } from "@/lib/seo";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { GaleriClient } from "@/components/galeri/GaleriClient";

export const metadata = buildPageMetadata({
  title: "Galeri Portofolio & Suasana Bengkel",
  description:
    "Dokumentasi pengerjaan kayu di bengkel Pak Sugiono, detail anyaman & serat kayu, serta hasil terpasang di rumah tinggal dan kafe.",
  path: "/galeri",
  image: "/images/bengkel-pengrajin.jpg",
});

export default function GaleriPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-wood">
            Galeri &amp; Portofolio
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
            Hasil Karya &amp; Suasana Bengkel
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Klik foto untuk melihat detail serat kayu, sambungan, dan penataan di ruang pelanggan. Dokumentasi proses pengerjaan terus kami kirimkan lewat WhatsApp selama pesanan dibuat.
          </p>
        </div>

        <WhatsAppLink
          message="Halo Pak Sugiono, saya melihat galeri portofolio dan ingin menanyakan pengadaan mebel untuk rumah/kafe saya."
          trackingLocation="gallery_header"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-dark"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span>Diskusi Proyek Anda</span>
        </WhatsAppLink>
      </div>

      <div className="mt-8">
        <GaleriClient items={daftarGaleri} />
      </div>
    </div>
  );
}
