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
  whatsappNomor: string; // Format internasional tanpa +, mis. 6281229976417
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
  kota: "Gunungkidul",
  provinsi: "DI Yogyakarta",
  tahunBerdiri: 2008,
  spesialisasi: "Kayu Jati, Mahoni, & Trembesi Solid",
  alamatLengkap:
    "WHJF+WX6 Kemiri, Gunungkidul Regency, Special Region of Yogyakarta",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=-8.0677003,110.5748857&z=16&output=embed",
  googleMapsLink: "https://maps.google.com/?q=-8.0677003,110.5748857",
  koordinat: {
    lat: -8.0677003,
    lng: 110.5748857,
  },
  jamBuka: [
    { hari: "Senin – Sabtu", jam: "08.00 – 17.00 WIB" },
    { hari: "Minggu & Hari Libur", jam: "Dengan janji temu via WhatsApp" },
  ],
  teleponTampil: "+62 812-2997-6417",
  teleponHref: "tel:+6281229976417",
  whatsappNomor:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281229976417",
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
      "DIY & Jawa Tengah: armada pikap bengkel langsung (1–2 hari setelah selesai).",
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
