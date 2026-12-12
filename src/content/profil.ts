export type ProfilUsaha = {
  nama: string;
  namaSingkat: string;
  tagline: string;
  deskripsiSingkat: string;
  kota: string;
  provinsi: string;
  tahunBerdiri: number;
  spesialisasi: string;
  alamatLengkap: string;
  googleMapsEmbedUrl: string;
  googleMapsLink: string;
  koordinat: {
    lat: number;
    lng: number;
  };
  jamBuka: {
    hari: string;
    jam: string;
  }[];
  teleponTampil: string;
  teleponHref: string;
  whatsappNomor: string; // Format internasional tanpa +, mis. 6281234567890
  email: string;
  mediaSosial: {
    instagram: string;
    facebook: string;
  };
  garansi: {
    judul: string;
    ringkasan: string;
    cakupan: string[];
  };
  pengiriman: {
    ringkasan: string;
    area: string[];
  };
  urlSitus: string;
};

/**
 * CATATAN PENGELOLAAN KONTEN (Sesuai PRD bagian 0 & 14):
 * Data di bawah menggunakan nilai contoh realistis agar website siap diuji.
 * Ganti nilai bertanda contoh (alamat, nomor WhatsApp, email, peta, tahun berdiri)
 * dengan data asli milik usaha Mebel Kayu Pak Sugiono sebelum rilis produksi.
 */
export const profilUsaha: ProfilUsaha = {
  nama: "Mebel Kayu Pak Sugiono",
  namaSingkat: "Pak Sugiono Mebel",
  tagline: "Kriya Kayu Solid Alami, Dikerjakan dengan Teliti dari Bengkel Sendiri",
  deskripsiSingkat:
    "Pengrajin mebel kayu jati, mahoni, dan trembesi solid untuk rumah tinggal, kafe, dan proyek interior. Menerima pesanan standar maupun ukuran custom.",
  kota: "Jepara",
  provinsi: "Jawa Tengah",
  tahunBerdiri: 2008,
  spesialisasi: "Kayu Jati, Mahoni, & Trembesi Solid",
  alamatLengkap:
    "Jl. Raya Tahunan – Ngabul KM 4, Kec. Tahunan, Kab. Jepara, Jawa Tengah 59451 (Contoh Alamat Bengkel)",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=-6.6177,110.6788&z=14&output=embed",
  googleMapsLink: "https://maps.google.com/?q=-6.6177,110.6788",
  koordinat: {
    lat: -6.6177,
    lng: 110.6788,
  },
  jamBuka: [
    { hari: "Senin – Sabtu", jam: "08.00 – 17.00 WIB" },
    { hari: "Minggu & Hari Libur", jam: "Dengan janji temu via WhatsApp" },
  ],
  teleponTampil: "0812-3456-7890 (Contoh)",
  teleponHref: "tel:+6281234567890",
  whatsappNomor:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281234567890",
  email: "bengkel@mebelpaksugiono.id",
  mediaSosial: {
    instagram: "https://instagram.com/mebelpaksugiono",
    facebook: "https://facebook.com/mebelpaksugiono",
  },
  garansi: {
    judul: "Garansi Konstruksi & Sambungan 2 Tahun",
    ringkasan:
      "Setiap perabot melewati pengeringan kayu terkontrol dan sambungan purus-lubang (mortise-tenon) yang kokoh.",
    cakupan: [
      "Perbaikan gratis bila terjadi keretakan sambungan konstruksi akibat pengerjaan dalam 2 tahun pemakaian wajar.",
      "Konsultasi perawatan permukaan kayu & opsi penyegaran finishing.",
      "Foto progres pengerjaan dikirim berkala lewat WhatsApp sebelum barang dikirim.",
    ],
  },
  pengiriman: {
    ringkasan:
      "Pengiriman aman dengan pelindung kardus tebal & karung goni khusus mebel dari bengkel ke rumah Anda.",
    area: [
      "Jawa Tengah & DIY: armada pikap bengkel langsung (1–2 hari setelah selesai).",
      "Jabodetabek, Jawa Barat, & Jawa Timur: ekspedisi khusus mebel terpercaya (2–4 hari).",
      "Luar Jawa: pengemasan peti kayu + kargo darat/laut dengan konfirmasi ongkos di awal.",
    ],
  },
  urlSitus:
    process.env.NEXT_PUBLIC_SITE_URL || "https://mebelpaksugiono.id",
};

export type Testimoni = {
  id: string;
  nama: string;
  kota: string;
  produkDibeli: string;
  kutipan: string;
};

/**
 * Catatan PRD FR-12: Testimoni di bawah adalah contoh tata letak.
 * Ganti dengan ulasan nyata beserta izin pelanggan sebelum dipublikasikan.
 */
export const daftarTestimoni: Testimoni[] = [
  {
    id: "testi-1",
    nama: "Ibu Ratna W.",
    kota: "Semarang",
    produkDibeli: "Meja Makan Jati Senopati (6 Kursi)",
    kutipan:
      "Serat kayunya rapi dan sambungannya terasa berat serta kokoh. Pak Sugiono rutin kirim foto waktu proses amplas dan finishing.",
  },
  {
    id: "testi-2",
    nama: "Mas Hendra & Tim",
    kota: "Yogyakarta",
    produkDibeli: "Meja Komunal Trembesi Custom (Kafe)",
    kutipan:
      "Pesan 4 meja panjang ukuran custom untuk kedai kopi kami. Ukuran presisi sesuai denah dan datang tepat waktu sebelum pembukaan.",
  },
  {
    id: "testi-3",
    nama: "Bapak Darmawan",
    kota: "Bekasi",
    produkDibeli: "Lemari Pakaian 3 Pintu Jati",
    kutipan:
      "Awalnya ragu pesan mebel dari luar kota, tapi komunikasinya jelas lewat WhatsApp dan packing-nya tebal sekali saat sampai rumah.",
  },
];
