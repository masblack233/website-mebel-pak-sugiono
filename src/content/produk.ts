export type KategoriProduk =
  | "meja"
  | "kursi"
  | "lemari"
  | "tempat-tidur"
  | "lainnya";

export type FotoProduk = {
  src: string;
  alt: string;
};

export type Produk = {
  slug: string;
  nama: string;
  kategori: KategoriProduk;
  jenisKayu: string;
  dimensi: string;
  finishing?: string;
  berat?: string;
  estimasiPengerjaan?: string;
  harga?: number;
  hargaKisaran?: string;
  deskripsi: string;
  keunggulan: string[];
  foto: FotoProduk[];
  unggulan?: boolean;
  urutanTerbaru: number;
};

export const labelKategori: Record<KategoriProduk, string> = {
  meja: "Meja",
  kursi: "Kursi",
  lemari: "Lemari",
  "tempat-tidur": "Tempat Tidur",
  lainnya: "Bufet & Lainnya",
};

export const daftarKategori: { id: KategoriProduk; label: string; deskripsi: string }[] = [
  {
    id: "meja",
    label: "Meja",
    deskripsi: "Meja makan keluarga, meja kopi trembesi, hingga meja kafe custom.",
  },
  {
    id: "kursi",
    label: "Kursi",
    deskripsi: "Kursi teras anyaman rotan, kursi makan, dan bangku kayu solid.",
  },
  {
    id: "lemari",
    label: "Lemari",
    deskripsi: "Lemari pakaian dan lemari simpan dengan konstruksi pintu presisi.",
  },
  {
    id: "tempat-tidur",
    label: "Tempat Tidur",
    deskripsi: "Dipan kayu jati & mahoni yang senyap dan kokoh menopang kasur.",
  },
  {
    id: "lainnya",
    label: "Bufet & Lainnya",
    deskripsi: "Bufet TV, credenza ruang tamu, rak buku, dan perabot pelengkap.",
  },
];

export const daftarProduk: Produk[] = [
  {
    slug: "meja-makan-jati-senopati",
    nama: "Set Meja Makan Jati Senopati (6 Kursi)",
    kategori: "meja",
    jenisKayu: "Kayu Jati Perhutani Pilihan",
    dimensi: "Meja 180 x 90 x 75 cm (6 kursi standar)",
    finishing: "Natural Satin Doff (Melamine / Teak Oil)",
    berat: "± 85 kg (keseluruhan set)",
    estimasiPengerjaan: "14 – 21 hari kerja",
    harga: 7850000,
    hargaKisaran: "Mulai Rp 7.850.000",
    deskripsi:
      "Set meja makan keluarga untuk 6 orang yang dibuat dari papan kayu jati solid berumur matang. Daun meja memiliki tepian bevel halus dengan sambungan konstruksi purus-lubang agar tidak mudah melengkung atau goyang meski dipakai bertahun-tahun.",
    keunggulan: [
      "Papan daun meja tebal 3 cm dari kayu jati kering oven.",
      "Sandaran kursi melengkung ergonomis mengikuti punggung.",
      "Bisa pesan ukuran 4 kursi (140 cm) atau 8 kursi (220 cm).",
    ],
    foto: [
      {
        src: "/images/produk/meja-makan-1.jpg",
        alt: "Tampak tiga perempat Set Meja Makan Jati Senopati dengan 6 kursi di ruang makan terang",
      },
      {
        src: "/images/produk/meja-makan-2.jpg",
        alt: "Detail serat kayu jati alami dan sambungan sudut meja makan Senopati",
      },
      {
        src: "/images/produk/meja-makan-3.jpg",
        alt: "Tampak meja makan jati terpasang di ruang makan keluarga dengan pencahayaan alami",
      },
    ],
    unggulan: true,
    urutanTerbaru: 6,
  },
  {
    slug: "kursi-teras-betawi-rotan",
    nama: "Kursi Teras Jati & Anyaman Rotan Betawi",
    kategori: "kursi",
    jenisKayu: "Kayu Jati Solid & Rotan Alami",
    dimensi: "62 x 66 x 82 cm (tinggi dudukan 42 cm)",
    finishing: "Warm Honey Matte",
    berat: "± 9 kg per kursi",
    estimasiPengerjaan: "7 – 12 hari kerja",
    harga: 1350000,
    hargaKisaran: "Rp 1.350.000 / unit",
    deskripsi:
      "Kursi santai bernuansa klasik Nusantara dengan rangka kayu jati solid dan anyaman rotan alami yang sejuk diduduki. Cocok untuk teras rumah, ruang baca, maupun area duduk kafe berkonsep hangat.",
    keunggulan: [
      "Sandaran dan dudukan memakai rotan anyam rapat yang lentur namun kuat.",
      "Sandaran tangan dibentuk melengkung halus nyaman di lengan.",
      "Tersedia paket hemat 2 kursi + 1 meja sudut bundar.",
    ],
    foto: [
      {
        src: "/images/produk/kursi-teras-1.jpg",
        alt: "Tampak depan serong Kursi Teras Jati dengan anyaman rotan alami",
      },
      {
        src: "/images/produk/kursi-teras-2.jpg",
        alt: "Detail anyaman rotan dan sambungan kayu sandaran tangan kursi teras jati",
      },
      {
        src: "/images/produk/kursi-teras-3.jpg",
        alt: "Detail dudukan rotan anyam rapat dan rangka kaki kayu jati solid",
      },
    ],
    unggulan: true,
    urutanTerbaru: 5,
  },
  {
    slug: "lemari-pakaian-jati-minimalis",
    nama: "Lemari Pakaian 3 Pintu Jati Minimalis",
    kategori: "lemari",
    jenisKayu: "Kayu Jati Solid",
    dimensi: "160 x 55 x 200 cm",
    finishing: "Natural Salak Muda / Satin Clear",
    berat: "± 110 kg (sistem knock-down rapi)",
    estimasiPengerjaan: "18 – 25 hari kerja",
    harga: 8900000,
    hargaKisaran: "Mulai Rp 8.900.000",
    deskripsi:
      "Lemari pakaian tiga pintu bergaya bersih tanpa ukiran berlebih sehingga menonjolkan serat alami kayu jati. Bagian dalam terbagi menjadi area gantung gamis/kemeja dan rak lipat bertingkat yang bisa disesuaikan.",
    keunggulan: [
      "Handle tanam ukir langsung di pintu kayu sehingga rapi dan awet.",
      "Engsel kuningan/soft-close kokoh menahan pintu kayu solid.",
      "Konstruksi bisa dibongkar-pasang bila akses tangga atau pintu rumah sempit.",
    ],
    foto: [
      {
        src: "/images/produk/lemari-jati-1.svg",
        alt: "Ilustrasi proporsi Lemari Pakaian 3 Pintu Kayu Jati Minimalis",
      },
      {
        src: "/images/produk/lemari-jati-2.svg",
        alt: "Diagram tata ruang interior Lemari Pakaian Jati dengan area gantung dan rak susun",
      },
      {
        src: "/images/produk/lemari-jati-3.svg",
        alt: "Diagram dimensi teknis lebar 160 cm dan tinggi 200 cm Lemari Pakaian Jati",
      },
    ],
    unggulan: true,
    urutanTerbaru: 4,
  },
  {
    slug: "meja-kopi-trembesi-alami",
    nama: "Meja Kopi Kayu Trembesi Tepi Alami",
    kategori: "meja",
    jenisKayu: "Kayu Trembesi (Suar) Utuh Tanpa Sambungan",
    dimensi: "120 x 65 x 45 cm (tebal papan ± 6 cm)",
    finishing: "Natural Matte Oil (tahan noda air ringan)",
    berat: "± 42 kg",
    estimasiPengerjaan: "10 – 14 hari kerja",
    harga: 2950000,
    hargaKisaran: "Rp 2.950.000 – Rp 3.600.000",
    deskripsi:
      "Meja tamu dari satu lembar utuh kayu trembesi (suar) dengan lekuk tepi alami pohon yang tidak diseragamkan. Perpaduan warna cokelat gelap di bagian tengah dan gubal terang di pinggir memberi karakter kuat di ruang tamu.",
    keunggulan: [
      "Setiap meja unik—foto potongan papan asli dikirim untuk Anda pilih dulu.",
      "Papan utuh setebal 6 cm tanpa sambungan lem di tengah.",
      "Pilihan kaki kayu solid atau rangka besi hollow doff.",
    ],
    foto: [
      {
        src: "/images/produk/meja-kopi-1.jpg",
        alt: "Meja Kopi Kayu Trembesi tepi alami di atas karpet netral ruang tamu",
      },
      {
        src: "/images/produk/meja-kopi-2.jpg",
        alt: "Detail pola serat organik kayu trembesi dengan finishing matte oil",
      },
      {
        src: "/images/produk/meja-kopi-3.jpg",
        alt: "Tampak ketebalan papan 6 cm meja kopi trembesi dan kaki kayu utuh",
      },
    ],
    unggulan: true,
    urutanTerbaru: 3,
  },
  {
    slug: "dipan-tempat-tidur-mahoni-nusantara",
    nama: "Tempat Tidur Dipan Kayu Mahoni Nusantara",
    kategori: "tempat-tidur",
    jenisKayu: "Kayu Mahoni Solid Kering Oven",
    dimensi: "Untuk kasur Queen 160 x 200 cm (tersedia 180 x 200 cm)",
    finishing: "Reddish Walnut Satin",
    berat: "± 72 kg",
    estimasiPengerjaan: "14 – 18 hari kerja",
    harga: 4650000,
    hargaKisaran: "Mulai Rp 4.650.000",
    deskripsi:
      "Rangka tempat tidur dari kayu mahoni solid pilihan dengan sandaran kepala berbilah vertikal yang rapi. Menggunakan penyangga palang tengah ekstra dan baut tanam baja sehingga tidak berderit saat dipakai.",
    keunggulan: [
      "Tinggi kolong ± 22 cm memudahkan menyapu dan membersihkan kolong.",
      "Palang alas rapat menopang kasur busa maupun springbed tanpa amblas.",
      "Bisa tambah laci penyimpanan di bagian bawah (pesanan custom).",
    ],
    foto: [
      {
        src: "/images/produk/dipan-mahoni-1.jpg",
        alt: "Tempat Tidur Dipan Kayu Mahoni ukuran Queen di kamar tidur bernuansa hangat",
      },
      {
        src: "/images/produk/dipan-mahoni-2.jpg",
        alt: "Detail bilah sandaran kepala dan sudut tiang kayu mahoni halus",
      },
      {
        src: "/images/produk/dipan-mahoni-3.jpg",
        alt: "Detail kaki dipan mahoni meruncing dan ruang kolong bersih",
      },
    ],
    unggulan: false,
    urutanTerbaru: 2,
  },
  {
    slug: "bufet-tv-jati-krawangan",
    nama: "Bufet TV & Credenza Kayu Jati Jalusi",
    kategori: "lainnya",
    jenisKayu: "Kayu Jati Solid",
    dimensi: "160 x 45 x 60 cm (custom panjang tersedia)",
    finishing: "Natural Teak Satin",
    berat: "± 48 kg",
    estimasiPengerjaan: "12 – 16 hari kerja",
    deskripsi:
      "Credenza sekaligus meja TV berbahan kayu jati dengan pintu geser bermotif jalusi (kisi-kisi) agar perangkat elektronik di dalamnya tetap memiliki sirkulasi udara. Lubang jalur kabel sudah disiapkan rapi di panel belakang.",
    keunggulan: [
      "Pintu geser hemat ruang, cocok untuk ruang keluarga berukuran ringkas.",
      "Rak tengah terbuka untuk set-top box, konsol, atau koleksi buku.",
      "Ukuran panjang bisa disesuaikan dari 120 cm hingga 220 cm.",
    ],
    foto: [
      {
        src: "/images/produk/bufet-tv-1.jpg",
        alt: "Bufet TV dan Credenza Kayu Jati pintu kisi-kisi di ruang keluarga",
      },
      {
        src: "/images/produk/bufet-tv-2.jpg",
        alt: "Detail kisi-kisi pintu geser jalusi dan tepian bevel meja bufet jati",
      },
      {
        src: "/images/produk/bufet-tv-3.jpg",
        alt: "Detail rak tengah terbuka dan kaki miring kokoh pada Bufet TV Jati Jalusi",
      },
    ],
    unggulan: false,
    urutanTerbaru: 1,
  },
];

export function getProdukBySlug(slug: string): Produk | undefined {
  return daftarProduk.find((item) => item.slug === slug);
}

export function getProdukTerkait(produk: Produk, batas = 3): Produk[] {
  const samaKategori = daftarProduk.filter(
    (item) => item.slug !== produk.slug && item.kategori === produk.kategori
  );
  const lainnya = daftarProduk.filter(
    (item) => item.slug !== produk.slug && item.kategori !== produk.kategori
  );
  return [...samaKategori, ...lainnya].slice(0, batas);
}
