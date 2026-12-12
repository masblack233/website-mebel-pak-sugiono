"use client";

import { useState, type FormEvent } from "react";
import { profilUsaha } from "@/content/profil";
import { WhatsAppIcon } from "@/components/ui/Icons";
import {
  buildKontakWhatsAppMessage,
  buildWhatsAppUrl,
  trackWhatsAppClick,
} from "@/lib/whatsapp";

export function KontakForm() {
  const [nama, setNama] = useState("");
  const [kota, setKota] = useState("");
  const [topik, setTopik] = useState("Tanya Produk Katalog");
  const [pesan, setPesan] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isiPesan = buildKontakWhatsAppMessage({ nama, kota, topik, pesan });
    trackWhatsAppClick("contact_form", topik);
    window.open(buildWhatsAppUrl(isiPesan), "_blank", "noopener,noreferrer");
  };

  const mailtoHref = `mailto:${profilUsaha.email}?subject=${encodeURIComponent(
    `[Website] ${topik} - ${nama || "Pertanyaan Mebel"}`
  )}&body=${encodeURIComponent(
    `Nama: ${nama}\nKota: ${kota}\n\n${pesan}`
  )}`;

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-serif text-2xl font-semibold text-foreground">
        Kirim Pesan Cepat ke WhatsApp
      </h2>
      <p className="mt-2 text-sm text-muted">
        Isi formulir singkat di bawah untuk menyusun pesan otomatis—tidak ada data yang disimpan di server, tombol kirim akan langsung membuka WhatsApp Anda.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="kontak-nama"
            className="block text-sm font-medium text-foreground"
          >
            Nama Anda
          </label>
          <input
            id="kontak-nama"
            type="text"
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Mis. Bapak Budi"
            className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground"
          />
        </div>

        <div>
          <label
            htmlFor="kontak-kota"
            className="block text-sm font-medium text-foreground"
          >
            Kota Tujuan Kirim
          </label>
          <input
            id="kontak-kota"
            type="text"
            value={kota}
            onChange={(e) => setKota(e.target.value)}
            placeholder="Mis. Semarang / Jakarta"
            className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="kontak-topik"
          className="block text-sm font-medium text-foreground"
        >
          Keperluan
        </label>
        <select
          id="kontak-topik"
          value={topik}
          onChange={(e) => setTopik(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground"
        >
          <option value="Tanya Produk Katalog">Tanya Produk Katalog</option>
          <option value="Pesanan Ukuran Custom">Pesanan Ukuran Custom</option>
          <option value="Pengadaan Kafe / Proyek">Pengadaan Kafe / Proyek</option>
          <option value="Janji Kunjungan Bengkel">Janji Kunjungan Bengkel</option>
        </select>
      </div>

      <div className="mt-4">
        <label
          htmlFor="kontak-pesan"
          className="block text-sm font-medium text-foreground"
        >
          Pesan / Pertanyaan
        </label>
        <textarea
          id="kontak-pesan"
          rows={4}
          required
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          placeholder="Tulis produk yang diminati, perkiraan ukuran, atau jadwal kunjungan..."
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-dark"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span>Buka di WhatsApp</span>
        </button>

        <a
          href={mailtoHref}
          className="inline-flex items-center rounded-xl border border-border bg-surface-warm px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-border/60"
        >
          Kirim via Email
        </a>
      </div>
    </form>
  );
}
