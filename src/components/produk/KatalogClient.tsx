"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  daftarKategori,
  type KategoriProduk,
  type Produk,
} from "@/content/produk";
import { SearchIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { ProductCard } from "@/components/produk/ProductCard";

type SortMode = "terbaru" | "harga-asc" | "harga-desc";

const validCategories = new Set<KategoriProduk>([
  "meja",
  "kursi",
  "lemari",
  "tempat-tidur",
  "lainnya",
]);

export function KatalogClient({ produkList }: { produkList: Produk[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const kategoriParam = searchParams.get("kategori");
  const initialKategori: KategoriProduk | "semua" =
    kategoriParam && validCategories.has(kategoriParam as KategoriProduk)
      ? (kategoriParam as KategoriProduk)
      : "semua";

  const [kategoriAktif, setKategoriAktif] = useState<KategoriProduk | "semua">(
    initialKategori
  );
  const [kataKunci, setKataKunci] = useState("");
  const [urutan, setUrutan] = useState<SortMode>("terbaru");

  const pilihKategori = (kategori: KategoriProduk | "semua") => {
    setKategoriAktif(kategori);
    const params = new URLSearchParams(searchParams.toString());
    if (kategori === "semua") {
      params.delete("kategori");
    } else {
      params.set("kategori", kategori);
    }
    const qs = params.toString();
    router.replace(qs ? `/produk?${qs}` : "/produk", { scroll: false });
  };

  const hasilFilter = useMemo(() => {
    const query = kataKunci.trim().toLowerCase();

    const filtered = produkList.filter((item) => {
      const cocokKategori =
        kategoriAktif === "semua" || item.kategori === kategoriAktif;
      if (!cocokKategori) return false;
      if (!query) return true;
      return (
        item.nama.toLowerCase().includes(query) ||
        item.jenisKayu.toLowerCase().includes(query) ||
        item.deskripsi.toLowerCase().includes(query)
      );
    });

    return [...filtered].sort((a, b) => {
      if (urutan === "harga-asc") {
        return (
          (a.harga ?? Number.MAX_SAFE_INTEGER) -
          (b.harga ?? Number.MAX_SAFE_INTEGER)
        );
      }
      if (urutan === "harga-desc") {
        return (b.harga ?? 0) - (a.harga ?? 0);
      }
      return b.urutanTerbaru - a.urutanTerbaru;
    });
  }, [produkList, kategoriAktif, kataKunci, urutan]);

  const resetFilter = () => {
    setKataKunci("");
    setUrutan("terbaru");
    pilihKategori("semua");
  };

  return (
    <div>
      <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <label htmlFor="cari-produk" className="sr-only">
              Cari produk atau jenis kayu
            </label>
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              id="cari-produk"
              type="search"
              value={kataKunci}
              onChange={(e) => setKataKunci(e.target.value)}
              placeholder="Cari nama produk atau kayu (mis. jati, trembesi, meja)..."
              className="w-full rounded-xl border border-border bg-background py-2.5 pr-4 pl-11 text-sm text-foreground placeholder:text-muted/70 focus:border-wood"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <label
              htmlFor="urutkan-produk"
              className="text-sm font-medium text-muted"
            >
              Urutkan:
            </label>
            <select
              id="urutkan-produk"
              value={urutan}
              onChange={(e) => setUrutan(e.target.value as SortMode)}
              className="rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground focus:border-wood"
            >
              <option value="terbaru">Terbaru</option>
              <option value="harga-asc">Harga Terendah</option>
              <option value="harga-desc">Harga Tertinggi</option>
            </select>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter kategori produk"
          className="mt-4 flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => pilihKategori("semua")}
            aria-pressed={kategoriAktif === "semua"}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              kategoriAktif === "semua"
                ? "bg-wood text-white"
                : "border border-border bg-background text-muted hover:bg-surface-warm hover:text-foreground"
            }`}
          >
            Semua ({produkList.length})
          </button>

          {daftarKategori.map((kat) => {
            const jumlah = produkList.filter((p) => p.kategori === kat.id).length;
            const aktif = kategoriAktif === kat.id;
            return (
              <button
                key={kat.id}
                type="button"
                onClick={() => pilihKategori(kat.id)}
                aria-pressed={aktif}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  aktif
                    ? "bg-wood text-white"
                    : "border border-border bg-background text-muted hover:bg-surface-warm hover:text-foreground"
                }`}
              >
                {kat.label} ({jumlah})
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted">
        Menampilkan <strong className="text-foreground">{hasilFilter.length}</strong> produk
        {kategoriAktif !== "semua" ? " pada kategori terpilih" : ""}.
      </p>

      {hasilFilter.length > 0 ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hasilFilter.map((produk) => (
            <ProductCard key={produk.slug} produk={produk} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
          <p className="font-serif text-xl font-semibold text-foreground">
            Belum ada produk yang cocok
          </p>
          <p className="mt-2 text-sm text-muted">
            Coba ubah kata kunci pencarian atau tanyakan langsung model yang Anda cari lewat WhatsApp—bengkel kami juga menerima pembuatan custom.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetFilter}
              className="rounded-lg border border-border bg-surface-warm px-4 py-2 text-sm font-semibold text-foreground hover:bg-border/60"
            >
              Reset Filter
            </button>
            <WhatsAppLink
              message={`Halo Pak Sugiono, saya mencari mebel "${kataKunci || "custom"}" tetapi belum ketemu di katalog. Bisa dibuatkan?`}
              trackingLocation="catalog_empty_state"
              className="inline-flex items-center gap-2 rounded-lg bg-whatsapp px-4 py-2 text-sm font-semibold text-white hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Tanya Model Custom</span>
            </WhatsAppLink>
          </div>
        </div>
      )}
    </div>
  );
}
