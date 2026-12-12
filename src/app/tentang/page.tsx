import Image from "next/image";
import Link from "next/link";
import { profilUsaha } from "@/content/profil";
import { buildPageMetadata } from "@/lib/seo";
import {
  ArrowRightIcon,
  CheckIcon,
  ShieldCheckIcon,
  TruckIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

export const metadata = buildPageMetadata({
  title: "Tentang Kami & Kebijakan Garansi",
  description: `Kenali bengkel ${profilUsaha.nama} di ${profilUsaha.kota}, pemilihan bahan kayu jati/mahoni/trembesi, standar sambungan, serta garansi dan pengiriman.`,
  path: "/tentang",
  image: "/images/bengkel-pengrajin.jpg",
});

const tahapanKerja = [
  {
    judul: "1. Pemilihan & Pengeringan Kayu",
    isi: "Kayu jati, mahoni, dan trembesi dipilih berumur cukup dan dikeringkan terlebih dahulu agar kadar air stabil sehingga meminimalkan risiko melengkung atau retak rambut.",
  },
  {
    judul: "2. Sambungan Konstruksi Purus-Lubang",
    isi: "Bagian penopang beban dirangkai memakai sambungan kayu purus-lubang (mortise-tenon) dan lem epoksi kayu khusus, bukan sekadar paku tembak.",
  },
  {
    judul: "3. Pengamplasan Bertahap & Finishing",
    isi: "Permukaan diamplas bertingkat hingga halus sebelum dilapisi cat dasar dan finishing akhir (natural satin doff, teak oil, atau warna sesuai permintaan).",
  },
  {
    judul: "4. Laporan Foto & Pengiriman Aman",
    isi: "Sebelum dibungkus, foto kondisi barang jadi dikirim lewat WhatsApp. Pengiriman dilindungi kardus tebal, busa sudut, dan karung goni khusus mebel.",
  },
];

export default function TentangPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-wood">
            Tentang Bengkel Kami
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
            Dikerjakan Langsung oleh Pengrajin Kayu di {profilUsaha.kota}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Sejak {profilUsaha.tahunBerdiri}, {profilUsaha.nama} berfokus membuat perabot kayu solid yang awet dipakai harian oleh keluarga maupun pelaku usaha kafe dan kantor. Dengan memesan langsung ke bengkel, Anda bisa berdiskusi soal ukuran, jenis kayu, dan warna finishing tanpa perantara.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppLink
              message="Halo Pak Sugiono, saya ingin mengenal lebih lanjut tentang bahan kayu dan sistem pemesanan di bengkel Anda."
              trackingLocation="about_hero"
              className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Hubungi Bengkel</span>
            </WhatsAppLink>
            <Link
              href="/produk"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground hover:bg-surface-warm"
            >
              <span>Lihat Katalog</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface-warm shadow-sm">
            <Image
              src="/images/bengkel-pengrajin.jpg"
              alt="Pak Sugiono di bengkel kayu sedang mengerjakan permukaan meja jati"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Proses Pengerjaan */}
      <section className="mt-14">
        <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
          Standar Pengerjaan di Bengkel
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tahapanKerja.map((tahap) => (
            <div
              key={tahap.judul}
              className="rounded-2xl border border-border bg-surface p-5 shadow-sm"
            >
              <h3 className="font-serif text-lg font-semibold text-wood-dark">
                {tahap.judul}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {tahap.isi}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Garansi & Pengiriman */}
      <section className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3">
            <ShieldCheckIcon className="h-7 w-7 text-wood" />
            <h2 className="font-serif text-2xl font-semibold text-foreground">
              {profilUsaha.garansi.judul}
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {profilUsaha.garansi.ringkasan}
          </p>
          <ul className="mt-5 space-y-2.5 text-sm text-foreground">
            {profilUsaha.garansi.cakupan.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-wood" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3">
            <TruckIcon className="h-7 w-7 text-wood" />
            <h2 className="font-serif text-2xl font-semibold text-foreground">
              Pengemasan &amp; Pengiriman
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {profilUsaha.pengiriman.ringkasan}
          </p>
          <ul className="mt-5 space-y-2.5 text-sm text-foreground">
            {profilUsaha.pengiriman.area.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-wood" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
