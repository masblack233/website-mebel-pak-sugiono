"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { FotoProduk } from "@/content/produk";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ZoomInIcon,
} from "@/components/ui/Icons";

export function ProductGallery({
  fotos,
  namaProduk,
}: {
  fotos: FotoProduk[];
  namaProduk: string;
}) {
  const [indeksAktif, setIndeksAktif] = useState(0);
  const [lightboxBuka, setLightboxBuka] = useState(false);

  const fotoAktif = fotos[indeksAktif] ?? fotos[0];

  const keSebelumnya = () => {
    setIndeksAktif((prev) => (prev - 1 + fotos.length) % fotos.length);
  };

  const keBerikutnya = () => {
    setIndeksAktif((prev) => (prev + 1) % fotos.length);
  };

  useEffect(() => {
    if (!lightboxBuka) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxBuka(false);
      } else if (event.key === "ArrowLeft") {
        setIndeksAktif((prev) => (prev - 1 + fotos.length) % fotos.length);
      } else if (event.key === "ArrowRight") {
        setIndeksAktif((prev) => (prev + 1) % fotos.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxBuka, fotos.length]);

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface-warm shadow-sm">
        <Image
          src={fotoAktif.src}
          alt={fotoAktif.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover"
        />

        <button
          type="button"
          onClick={() => setLightboxBuka(true)}
          aria-label={`Perbesar foto ${namaProduk}`}
          className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-foreground/85 px-3 py-2 text-xs font-semibold text-white shadow backdrop-blur transition-colors hover:bg-foreground"
        >
          <ZoomInIcon className="h-4 w-4" />
          <span>Perbesar Foto</span>
        </button>

        {fotos.length > 1 && (
          <>
            <button
              type="button"
              onClick={keSebelumnya}
              aria-label="Foto sebelumnya"
              className="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-surface/90 text-foreground shadow transition-colors hover:bg-surface"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={keBerikutnya}
              aria-label="Foto berikutnya"
              className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-surface/90 text-foreground shadow transition-colors hover:bg-surface"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      <div className="mt-3 grid grid-cols-3 gap-3">
        {fotos.map((foto, idx) => {
          const aktif = idx === indeksAktif;
          return (
            <button
              key={foto.src}
              type="button"
              onClick={() => setIndeksAktif(idx)}
              aria-label={`Pilih sudut foto ${idx + 1}: ${foto.alt}`}
              aria-current={aktif ? "true" : undefined}
              className={`relative aspect-[4/3] overflow-hidden rounded-xl border-2 bg-surface-warm transition-all ${
                aktif
                  ? "border-wood ring-2 ring-wood/30"
                  : "border-border opacity-80 hover:opacity-100"
              }`}
            >
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                sizes="(max-width: 1024px) 30vw, 18vw"
                className="object-cover"
              />
            </button>
          );
        })}
      </div>

      {lightboxBuka && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galeri foto ${namaProduk}`}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxBuka(false)}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex w-full items-center justify-between text-white">
              <p className="text-sm font-medium">
                {namaProduk} ({indeksAktif + 1}/{fotos.length})
              </p>
              <button
                type="button"
                onClick={() => setLightboxBuka(false)}
                aria-label="Tutup perbesaran foto"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-warm">
              <Image
                src={fotoAktif.src}
                alt={fotoAktif.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
              {fotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={keSebelumnya}
                    aria-label="Foto sebelumnya"
                    className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                  >
                    <ChevronLeftIcon className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={keBerikutnya}
                    aria-label="Foto berikutnya"
                    className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                  >
                    <ChevronRightIcon className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <p className="mt-3 text-center text-sm text-white/85">
              {fotoAktif.alt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
