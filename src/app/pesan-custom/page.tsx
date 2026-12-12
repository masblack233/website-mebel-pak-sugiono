import { buildPageMetadata } from "@/lib/seo";
import { PesanCustomBuilder } from "@/components/custom/PesanCustomBuilder";

export const metadata = buildPageMetadata({
  title: "Panduan Pesanan Custom",
  description:
    "Cara memesan mebel kayu ukuran custom di Mebel Kayu Pak Sugiono. Tentukan jenis kayu, ukuran, dan kirim rincian langsung lewat WhatsApp.",
  path: "/pesan-custom",
});

const langkahCustom = [
  {
    nomor: "01",
    judul: "Ukur Ruangan & Tentukan Model",
    isi: "Catat panjang, lebar, dan tinggi maksimal di ruangan Anda, serta sertakan foto inspirasi model bila ada.",
  },
  {
    nomor: "02",
    judul: "Diskusi Kayu & Estimasi Biaya",
    isi: "Kami bantu rekomendasikan jenis kayu (jati, mahoni, atau trembesi) serta rincian harga dan lama pengerjaan.",
  },
  {
    nomor: "03",
    judul: "Tanda Jadi & Progres Berkala",
    isi: "Setelah ukuran dan gambar kerja disepakati, pengerjaan dimulai dan foto perkembangan dikirim bertahap via WhatsApp.",
  },
  {
    nomor: "04",
    judul: "Finishing, Pelunasan & Kirim",
    isi: "Barang jadi difoto lengkap sebelum dikemas aman dan dikirim ke alamat Anda.",
  },
];

export default function PesanCustomPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-wood">
          Pesanan Khusus (Custom)
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
          Buat Mebel Sesuai Ukuran &amp; Kebutuhan Ruangan Anda
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Selain model yang tampil di katalog, kami melayani pembuatan meja kafe, meja makan keluarga ukuran panjang, lemari pas sudut ruang, hingga pengadaan perabot proyek.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {langkahCustom.map((langkah) => (
          <div
            key={langkah.nomor}
            className="rounded-2xl border border-border bg-surface p-5 shadow-sm"
          >
            <span className="font-serif text-2xl font-semibold text-wood">
              {langkah.nomor}
            </span>
            <h2 className="mt-2 font-serif text-lg font-semibold text-foreground">
              {langkah.judul}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {langkah.isi}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <PesanCustomBuilder />
      </div>
    </div>
  );
}
