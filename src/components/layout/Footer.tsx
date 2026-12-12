import Link from "next/link";
import { profilUsaha } from "@/content/profil";
import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

export function Footer() {
  const tahunSekarang = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-foreground text-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl font-semibold text-white">
            {profilUsaha.nama}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-background/80">
            {profilUsaha.deskripsiSingkat}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <WhatsAppLink
              message="Halo Pak Sugiono, saya menghubungi dari footer website."
              trackingLocation="footer"
              className="inline-flex items-center gap-2 rounded-lg bg-whatsapp px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp Bengkel</span>
            </WhatsAppLink>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-background/70">
            Halaman
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/produk" className="text-background/85 hover:text-white hover:underline">
                Katalog Produk
              </Link>
            </li>
            <li>
              <Link href="/galeri" className="text-background/85 hover:text-white hover:underline">
                Galeri Proyek & Bengkel
              </Link>
            </li>
            <li>
              <Link href="/pesan-custom" className="text-background/85 hover:text-white hover:underline">
                Panduan Pesanan Custom
              </Link>
            </li>
            <li>
              <Link href="/tentang" className="text-background/85 hover:text-white hover:underline">
                Tentang Kami & Garansi
              </Link>
            </li>
            <li>
              <Link href="/kontak" className="text-background/85 hover:text-white hover:underline">
                Kontak & Lokasi Bengkel
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-background/70">
            Kontak & Jam Buka
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-background/85">
            <li className="flex items-start gap-2.5">
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>{profilUsaha.alamatLengkap}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <div>
                {profilUsaha.jamBuka.map((item) => (
                  <p key={item.hari}>
                    <span className="font-medium text-white">{item.hari}:</span>{" "}
                    {item.jam}
                  </p>
                ))}
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <PhoneIcon className="h-4 w-4 shrink-0 text-amber-300" />
              <a href={profilUsaha.teleponHref} className="hover:text-white hover:underline">
                {profilUsaha.teleponTampil}
              </a>
            </li>
          </ul>

          <div className="mt-4 flex items-center gap-4 text-sm">
            <a
              href={profilUsaha.mediaSosial.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-200 hover:text-white hover:underline"
            >
              Instagram
            </a>
            <a
              href={profilUsaha.mediaSosial.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-200 hover:text-white hover:underline"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-background/70 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {tahunSekarang} {profilUsaha.nama}. Seluruh hak cipta dilindungi.
          </p>
          <p>
            Catatan: Data alamat, kontak, dan testimoni saat ini berupa contoh siap pakai sebelum pengisian data asli usaha.
          </p>
        </div>
      </div>
    </footer>
  );
}
