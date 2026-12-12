import Image from "next/image";
import Link from "next/link";
import { labelKategori, type Produk } from "@/content/produk";
import { formatHargaProduk } from "@/lib/format";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { buildProdukWhatsAppMessage } from "@/lib/whatsapp";

export function ProductCard({ produk }: { produk: Produk }) {
  const fotoUtama = produk.foto[0];
  const hargaTampil = formatHargaProduk(produk.harga, produk.hargaKisaran);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-shadow hover:shadow-md">
      <Link
        href={`/produk/${produk.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-surface-warm"
      >
        <Image
          src={fotoUtama.src}
          alt={fotoUtama.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 rounded-full bg-background/95 px-3 py-1 text-xs font-semibold text-wood-dark shadow-sm">
          {labelKategori[produk.kategori]}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-muted">{produk.jenisKayu}</p>
        <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-foreground">
          <Link
            href={`/produk/${produk.slug}`}
            className="hover:text-wood hover:underline"
          >
            {produk.nama}
          </Link>
        </h3>
        <p className="mt-1.5 text-xs text-muted">Ukuran: {produk.dimensi}</p>

        <div className="mt-auto pt-4">
          <p className="text-base font-bold text-wood-dark">{hargaTampil}</p>

          <div className="mt-4 flex items-center gap-2">
            <Link
              href={`/produk/${produk.slug}`}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-warm px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-border/60"
            >
              <span>Lihat Detail</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <WhatsAppLink
              message={buildProdukWhatsAppMessage(produk.nama)}
              trackingLocation="product_card"
              trackingLabel={produk.slug}
              ariaLabel={`Tanya ${produk.nama} via WhatsApp`}
              className="inline-flex items-center justify-center rounded-lg bg-whatsapp p-2.5 text-white transition-colors hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </article>
  );
}
