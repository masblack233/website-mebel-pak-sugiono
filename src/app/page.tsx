import Image from "next/image";
import Link from "next/link";
import { daftarGaleri } from "@/content/galeri";
import { daftarKategori, daftarProduk } from "@/content/produk";
import { daftarTestimoni, profilUsaha } from "@/content/profil";
import { buildPageMetadata } from "@/lib/seo";
import {
  ArrowRightIcon,
  CheckIcon,
  RulerIcon,
  ShieldCheckIcon,
  TruckIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { ProductCard } from "@/components/produk/ProductCard";

export const metadata = buildPageMetadata({
  title: `${profilUsaha.nama} | Mebel Kayu Jati, Mahoni & Trembesi Solid`,
  description:
    "Etalase mebel kayu solid buatan bengkel Pak Sugiono. Tersedia meja makan jati, kursi teras rotan, lemari pakaian, dipan mahoni, dan pesanan custom.",
  path: "/",
  image: "/images/hero-mebel.jpg",
});

export default function BerandaPage() {
  const produkUnggulan = daftarProduk.filter((p) => p.unggulan).slice(0, 4);

  return (
    <>
      {/* Hero Section (FR-10) */}
      <section className="border-b border-border bg-surface-warm/50">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-semibold text-wood-dark">
              Bengkel Pengrajin Kayu • {profilUsaha.kota}, {profilUsaha.provinsi}
            </p>
            <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Mebel Kayu Solid yang Kokoh untuk Rumah &amp; Usaha Anda
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Dikerjakan langsung di bengkel {profilUsaha.nama} sejak {profilUsaha.tahunBerdiri} dengan kayu jati, mahoni, dan trembesi pilihan. Ukuran jelas, foto nyata, dan konsultasi langsung lewat WhatsApp tanpa perantara.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <WhatsAppLink
                message="Halo Pak Sugiono, saya ingin konsultasi pembelian mebel kayu dari halaman utama website."
                trackingLocation="hero_cta"
                className="inline-flex items-center gap-2.5 rounded-xl bg-whatsapp px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-dark"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Tanya via WhatsApp</span>
              </WhatsAppLink>
              <Link
                href="/produk"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-warm"
              >
                <span>Lihat Katalog</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <ul className="mt-7 grid grid-cols-1 gap-2.5 text-sm text-muted sm:grid-cols-3">
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 shrink-0 text-wood" />
                <span>Kayu kering oven</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 shrink-0 text-wood" />
                <span>Bisa ukuran custom</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 shrink-0 text-wood" />
                <span>Garansi konstruksi 2 th</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface-warm shadow-md">
              <Image
                src="/images/hero-mebel.jpg"
                alt="Set meja makan dan kursi kayu jati solid karya Mebel Kayu Pak Sugiono di ruang makan terang"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-2.5 text-xs text-muted">
              Set Meja Makan Kayu Jati Solid finishing natural satin — siap dipesan sesuai kapasitas ruang makan Anda.
            </p>
          </div>
        </div>
      </section>

      {/* Kategori Produk (FR-11) */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-wood">
              Pilihan Kategori
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-foreground sm:text-3xl">
              Cari Perabot Sesuai Kebutuhan Ruang
            </h2>
          </div>
          <Link
            href="/produk"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-wood-dark hover:underline"
          >
            <span>Semua Produk</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {daftarKategori.map((kat) => {
            const jumlah = daftarProduk.filter((p) => p.kategori === kat.id).length;
            return (
              <Link
                key={kat.id}
                href={`/produk?kategori=${kat.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-wood/60 hover:shadow-sm"
              >
                <div>
                  <span className="inline-block rounded-md bg-surface-warm px-2.5 py-1 text-xs font-semibold text-wood-dark">
                    {jumlah} Model
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-foreground group-hover:text-wood">
                    {kat.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {kat.deskripsi}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-wood-dark">
                  <span>Buka kategori</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Produk Unggulan (FR-11) */}
      <section className="border-y border-border bg-surface-warm/40">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-wood">
                Produk Unggulan
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-foreground sm:text-3xl">
                Karya Pilihan dari Bengkel Kami
              </h2>
            </div>
            <Link
              href="/produk"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-wood-dark hover:underline"
            >
              <span>Jelajahi Katalog Lengkap</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {produkUnggulan.map((produk) => (
              <ProductCard key={produk.slug} produk={produk} />
            ))}
          </div>
        </div>
      </section>

      {/* Keunggulan Bahan, Pengerjaan & Bengkel (FR-11) */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface-warm shadow-sm">
              <Image
                src="/images/bengkel-pengrajin.jpg"
                alt="Pengrajin kayu di bengkel Pak Sugiono sedang menyerut papan kayu jati solid"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <p className="mt-2.5 text-xs text-muted">
              Suasana pengerjaan serut halus &amp; pemeriksaan serat kayu langsung di bengkel kami.
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-wood">
              Mengapa Memesan Langsung ke Pengrajin
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-foreground sm:text-3xl">
              Bahan Kayu Terpilih, Konstruksi Kuat, dan Transparan
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Kami tidak menggunakan serbuk kayu atau papan lapis tipis pada rangka utama. Setiap perabot dibuat oleh tukang berpengalaman dan dapat dipantau perkembangannya lewat foto WhatsApp sebelum dikirim.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-surface p-4">
                <ShieldCheckIcon className="h-6 w-6 text-wood" />
                <h3 className="mt-3 font-semibold text-foreground">
                  Garansi Sambungan
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {profilUsaha.garansi.judul} untuk pemakaian rumah tangga normal.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-surface p-4">
                <RulerIcon className="h-6 w-6 text-wood" />
                <h3 className="mt-3 font-semibold text-foreground">
                  Ukuran Bisa Disesuaikan
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Panjang meja, lebar lemari, dan warna finishing bisa ikut denah ruangan Anda.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-surface p-4">
                <TruckIcon className="h-6 w-6 text-wood" />
                <h3 className="mt-3 font-semibold text-foreground">
                  Kirim Jawa &amp; Luar Pulau
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Pelindung berlapis dan ekspedisi khusus mebel dengan konfirmasi ongkos di awal.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/tentang"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-surface-warm"
              >
                <span>Pelajari Proses &amp; Garansi</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/pesan-custom"
                className="inline-flex items-center gap-1.5 rounded-lg bg-wood px-4 py-2.5 text-sm font-semibold text-white hover:bg-wood-dark"
              >
                <span>Panduan Pesan Custom</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cuplikan Galeri Proyek */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-wood">
                Portofolio &amp; Bengkel
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-foreground sm:text-3xl">
                Terpasang di Rumah &amp; Kafe Pelanggan
              </h2>
            </div>
            <Link
              href="/galeri"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-wood-dark hover:underline"
            >
              <span>Lihat Semua Galeri</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {daftarGaleri.slice(0, 3).map((item) => (
              <Link
                key={item.id}
                href="/galeri"
                className="group overflow-hidden rounded-2xl border border-border bg-background"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-warm">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-medium text-wood">{item.kategori} • {item.lokasi}</p>
                  <h3 className="mt-1 font-serif text-base font-semibold text-foreground">
                    {item.judul}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimoni Pelanggan (FR-11, FR-12) */}
      <section className="border-t border-border bg-surface-warm/50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-wood">
              Cerita Pembeli (Contoh Tata Letak)
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-foreground sm:text-3xl">
              Kesan Pelanggan Setelah Mebel Sampai di Rumah
            </h2>
            <p className="mt-2 text-xs text-muted">
              Catatan: Kutipan di bawah adalah contoh isi sebelum ulasan nyata dari pelanggan Pak Sugiono dimasukkan dengan izin pemilik ulasan.
            </p>
          </div>

          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {daftarTestimoni.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-sm"
              >
                <blockquote className="text-sm leading-relaxed text-foreground">
                  &ldquo;{item.kutipan}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{item.nama}</p>
                  <p className="text-xs text-muted">
                    {item.kota} • {item.produkDibeli}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Penutup (FR-11) */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="rounded-3xl bg-wood px-6 py-10 text-white shadow-md sm:px-12 sm:py-12">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
                Punya Ukuran Ruangan Khusus atau Ingin Diskusi Harga?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/90 sm:text-base">
                Kirim foto inspirasi atau ukuran ruangan Anda lewat WhatsApp. Pak Sugiono siap bantu hitung kebutuhan bahan dan estimasi ongkos kirim ke kota Anda.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <WhatsAppLink
                message="Halo Pak Sugiono, saya ingin konsultasi mebel kayu dan menanyakan estimasi harga/ongkos kirim."
                trackingLocation="home_closing_cta"
                className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-5 py-3.5 text-sm font-semibold text-white shadow-sm ring-1 ring-white/25 transition-colors hover:bg-whatsapp-dark"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Chat Pak Sugiono</span>
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
