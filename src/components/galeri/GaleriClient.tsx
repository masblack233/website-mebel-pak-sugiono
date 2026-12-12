"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { ItemGaleri } from "@/content/galeri";
import { CloseIcon, ZoomInIcon } from "@/components/ui/Icons";

const filterPilihan = [
  "Semua",
  "Proyek Rumah",
  "Proyek Kafe",
  "Proses Bengkel",
  "Detail Produk",
] as const;

export function GaleriClient({ items }: { items: ItemGaleri[] }) {
  const [kategori, setKategori] =
    useState<(typeof filterPilihan)[number]>("Semua");
  const [itemTerpilih, setItemTerpilih] = useState<ItemGaleri | null>(null);

  const daftarTampil =
    kategori === "Semua"
      ? items
      : items.filter((item) => item.kategori === kategori);

  useEffect(() => {
    if (!itemTerpilih) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setItemTerpilih(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [itemTerpilih]);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter galeri portofolio"
        className="flex flex-wrap gap-2"
      >
        {filterPilihan.map((pilihan) => {
          const aktif = kategori === pilihan;
          return (
            <button
              key={pilihan}
              type="button"
              onClick={() => setKategori(pilihan)}
              aria-pressed={aktif}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                aktif
                  ? "bg-wood text-white"
                  : "border border-border bg-surface text-muted hover:bg-surface-warm hover:text-foreground"
              }`}
            >
              {pilihan}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {daftarTampil.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
          >
            <button
              type="button"
              onClick={() => setItemTerpilih(item)}
              aria-label={`Perbesar foto ${item.judul}`}
              className="relative aspect-[4/3] w-full overflow-hidden bg-surface-warm text-left"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute top-3 left-3 rounded-full bg-background/95 px-3 py-1 text-xs font-semibold text-wood-dark shadow-sm">
                {item.kategori}
              </span>
              <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-foreground/80 text-white opacity-90 transition-opacity group-hover:opacity-100">
                <ZoomInIcon className="h-4 w-4" />
              </span>
            </button>

            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-medium text-muted">
                {item.lokasi} • {item.jenisKayu}
              </p>
              <h2 className="mt-1 font-serif text-lg font-semibold text-foreground">
                {item.judul}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.deskripsi}
              </p>
            </div>
          </article>
        ))}
      </div>

      {itemTerpilih && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={itemTerpilih.judul}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setItemTerpilih(null)}
        >
          <div
            className="w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between text-white">
              <div>
                <p className="font-serif text-lg font-semibold">
                  {itemTerpilih.judul}
                </p>
                <p className="text-xs text-white/75">
                  {itemTerpilih.lokasi} • {itemTerpilih.jenisKayu}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setItemTerpilih(null)}
                aria-label="Tutup foto"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-warm">
              <Image
                src={itemTerpilih.src}
                alt={itemTerpilih.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <p className="mt-3 text-sm text-white/85">
              {itemTerpilih.deskripsi}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
