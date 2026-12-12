export type ItemGaleri = {
  id: string;
  judul: string;
  kategori: "Proyek Rumah" | "Proyek Kafe" | "Proses Bengkel" | "Detail Produk";
  lokasi: string;
  jenisKayu: string;
  deskripsi: string;
  src: string;
  alt: string;
};

export const daftarGaleri: ItemGaleri[] = [
  {
    id: "galeri-1",
    judul: "Ruang Makan Keluarga dengan Meja Jati Senopati",
    kategori: "Proyek Rumah",
    lokasi: "Semarang, Jawa Tengah",
    jenisKayu: "Jati Perhutani",
    deskripsi:
      "Pengadaan set meja makan 6 kursi finishing satin doff yang selaras dengan lantai batu alam dan pencahayaan ruang makan terbuka.",
    src: "/images/hero-mebel.jpg",
    alt: "Set meja makan kayu jati solid dan 6 kursi terpasang di ruang makan rumah tinggal",
  },
  {
    id: "galeri-2",
    judul: "Pengerjaan Serut Halus & Sambungan di Bengkel",
    kategori: "Proses Bengkel",
    lokasi: "Bengkel Kemiri, Gunungkidul",
    jenisKayu: "Jati Kering Oven",
    deskripsi:
      "Setiap daun meja diserut dan diperiksa kerataannya secara manual sebelum masuk tahap pengamplasan tiga tingkat dan pelapisan finishing.",
    src: "/images/bengkel-pengrajin.jpg",
    alt: "Pengrajin kayu di bengkel Pak Sugiono sedang menyerut papan kayu jati solid",
  },
  {
    id: "galeri-3",
    judul: "Meja Komunal & Kursi untuk Kedai Kopi",
    kategori: "Proyek Kafe",
    lokasi: "Sleman, Yogyakarta",
    jenisKayu: "Trembesi & Jati",
    deskripsi:
      "Pesanan custom 4 unit meja komunal kayu trembesi panjang 240 cm beserta 18 kursi makan ringan untuk area duduk dalam ruangan kafe.",
    src: "/images/produk/meja-kopi-1.jpg",
    alt: "Interior kedai kopi dengan meja komunal kayu trembesi tebal dan kursi kayu jati",
  },
  {
    id: "galeri-4",
    judul: "Penataan Ruang Tamu Minimalis Nusantara",
    kategori: "Proyek Rumah",
    lokasi: "Bintaro, Tangerang Selatan",
    jenisKayu: "Jati & Rotan Alami",
    deskripsi:
      "Kombinasi bufet credenza jalusi sepanjang 180 cm dan sepasang kursi santai anyaman rotan untuk ruang keluarga.",
    src: "/images/produk/bufet-tv-1.jpg",
    alt: "Ruang tamu rumah modern dengan credenza kayu jati dan kursi santai rotan",
  },
  {
    id: "galeri-5",
    judul: "Detail Anyaman Rotan & Sambungan Lengan Kursi",
    kategori: "Detail Produk",
    lokasi: "Bengkel Kemiri, Gunungkidul",
    jenisKayu: "Jati & Rotan",
    deskripsi:
      "Anyaman rotan alami ditarik kencang pada bingkai kayu jati dan dikunci pasak kayu halus tanpa paku terlihat.",
    src: "/images/produk/kursi-teras-2.jpg",
    alt: "Close-up anyaman rotan alami dan sambungan sandaran tangan kursi jati",
  },
  {
    id: "galeri-6",
    judul: "Serat Alami Papan Utuh Kayu Trembesi",
    kategori: "Detail Produk",
    lokasi: "Bengkel Kemiri, Gunungkidul",
    jenisKayu: "Trembesi (Suar) Utuh",
    deskripsi:
      "Pelapisan matte oil mempertahankan karakter urat kayu trembesi tanpa rasa lengket dan tetap terlindungi dari tumpahan minuman.",
    src: "/images/produk/meja-kopi-2.jpg",
    alt: "Close-up serat organik meja kopi kayu trembesi utuh dengan finishing matte oil",
  },
];
