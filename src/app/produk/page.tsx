import { Suspense } from "react";
import { daftarProduk } from "@/content/produk";
import { buildPageMetadata } from "@/lib/seo";
import { KatalogClient } from "@/components/produk/KatalogClient";

export const metadata = buildPageMetadata({
  title: "Katalog Produk Mebel Kayu",
  description:
    "Lihat koleksi meja makan jati, kursi teras rotan, lemari pakaian, meja kopi trembesi, dipan mahoni, dan bufet TV buatan pengrajin Pak Sugiono.",
  path: "/produk",
});

export default function ProdukPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-wood">
          Katalog Mebel
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
          Koleksi Perabot Kayu Solid
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Pilih kategori atau cari berdasarkan jenis kayu. Semua ukuran pada katalog dapat disesuaikan apabila Anda memesan secara custom.
        </p>
      </div>

      <div className="mt-8">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-border bg-surface p-8 text-sm text-muted">
              Memuat katalog produk...
            </div>
          }
        >
          <KatalogClient produkList={daftarProduk} />
        </Suspense>
      </div>
    </div>
  );
}
