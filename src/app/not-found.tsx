import Link from "next/link";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <p className="rounded-full bg-surface-warm px-3.5 py-1 text-xs font-semibold text-wood-dark">
        Halaman 404
      </p>
      <h1 className="mt-4 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-3 text-base text-muted">
        Maaf, alamat halaman yang Anda buka tidak tersedia atau sudah dipindahkan. Anda bisa kembali melihat katalog produk kami atau bertanya langsung lewat WhatsApp.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/produk"
          className="inline-flex items-center gap-2 rounded-xl bg-wood px-5 py-3 text-sm font-semibold text-white hover:bg-wood-dark"
        >
          <span>Lihat Katalog Produk</span>
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
        <WhatsAppLink
          message="Halo Pak Sugiono, saya mencari produk mebel di website Anda."
          trackingLocation="not_found"
          className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white hover:bg-whatsapp-dark"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>Tanya WhatsApp</span>
        </WhatsAppLink>
      </div>
    </div>
  );
}
