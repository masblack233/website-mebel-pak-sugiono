"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { buildCustomWhatsAppMessage } from "@/lib/whatsapp";

const pilihanPerabot = [
  "Meja Makan / Meja Kafe",
  "Lemari Pakaian / Kabinet",
  "Kursi / Bangku Panjang",
  "Dipan Tempat Tidur",
  "Bufet TV / Credenza",
  "Set Proyek Kafe / Kantor",
];

const pilihanKayu = [
  "Kayu Jati Solid",
  "Kayu Mahoni Solid",
  "Kayu Trembesi (Suar) Utuh",
  "Minta Saran Pak Sugiono",
];

export function PesanCustomBuilder() {
  const [jenisPerabot, setJenisPerabot] = useState(pilihanPerabot[0]);
  const [jenisKayu, setJenisKayu] = useState(pilihanKayu[0]);
  const [ukuran, setUkuran] = useState("");
  const [kotaKirim, setKotaKirim] = useState("");
  const [catatan, setCatatan] = useState("");

  const previewPesan = buildCustomWhatsAppMessage({
    jenisPerabot,
    jenisKayu,
    ukuran,
    kotaKirim,
    catatan,
  });

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8 lg:col-span-3">
        <h2 className="font-serif text-2xl font-semibold text-foreground">
          Susun Rincian Pesanan Custom
        </h2>
        <p className="mt-2 text-sm text-muted">
          Alat bantu ini hanya menyusun teks pesan WhatsApp agar konsultasi ukuran, pilihan kayu, dan estimasi harga lebih cepat.
        </p>

        <div className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="custom-perabot"
              className="block text-sm font-medium text-foreground"
            >
              Jenis Perabot
            </label>
            <select
              id="custom-perabot"
              value={jenisPerabot}
              onChange={(e) => setJenisPerabot(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground"
            >
              {pilihanPerabot.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="custom-kayu"
              className="block text-sm font-medium text-foreground"
            >
              Pilihan Kayu
            </label>
            <select
              id="custom-kayu"
              value={jenisKayu}
              onChange={(e) => setJenisKayu(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground"
            >
              {pilihanKayu.map((kayu) => (
                <option key={kayu} value={kayu}>
                  {kayu}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="custom-ukuran"
                className="block text-sm font-medium text-foreground"
              >
                Perkiraan Ukuran (P x L x T)
              </label>
              <input
                id="custom-ukuran"
                type="text"
                value={ukuran}
                onChange={(e) => setUkuran(e.target.value)}
                placeholder="Mis. 200 x 95 x 75 cm"
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground"
              />
            </div>

            <div>
              <label
                htmlFor="custom-kota"
                className="block text-sm font-medium text-foreground"
              >
                Kota Tujuan Pengiriman
              </label>
              <input
                id="custom-kota"
                type="text"
                value={kotaKirim}
                onChange={(e) => setKotaKirim(e.target.value)}
                placeholder="Mis. Yogyakarta"
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="custom-catatan"
              className="block text-sm font-medium text-foreground"
            >
              Catatan Model / Warna Finishing (Opsional)
            </label>
            <textarea
              id="custom-catatan"
              rows={3}
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder="Mis. warna natural doff, sudut meja dibuat agak membulat untuk anak-anak..."
              className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface-warm p-6 lg:col-span-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-wood-dark">
            Pratinjau Pesan WhatsApp
          </p>
          <pre className="mt-3 rounded-xl border border-border bg-surface p-4 font-sans text-sm leading-relaxed whitespace-pre-wrap text-foreground">
            {previewPesan}
          </pre>
        </div>

        <div className="mt-6">
          <WhatsAppLink
            message={previewPesan}
            trackingLocation="custom_order_builder"
            trackingLabel={jenisPerabot}
            className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-dark"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>Kirim Rincian ke WhatsApp</span>
          </WhatsAppLink>
          <p className="mt-2.5 text-center text-xs text-muted">
            Jika sudah punya foto contoh atau sketsa tangan, Anda bisa langsung kirim fotonya di chat WhatsApp setelah tombol ditekan.
          </p>
        </div>
      </div>
    </div>
  );
}
