import { profilUsaha } from "@/content/profil";
import { buildPageMetadata } from "@/lib/seo";
import {
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { KontakForm } from "@/components/kontak/KontakForm";

export const metadata = buildPageMetadata({
  title: "Kontak & Lokasi Bengkel",
  description: `Hubungi ${profilUsaha.nama} lewat WhatsApp atau telepon, cek jam buka, dan lihat alamat bengkel kami di ${profilUsaha.kota}.`,
  path: "/kontak",
});

export default function KontakPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-wood">
          Hubungi Kami
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
          Kontak &amp; Lokasi Bengkel
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Silakan hubungi kami lewat WhatsApp untuk tanya stok, estimasi ongkos kirim, atau menjadwalkan kunjungan langsung ke bengkel.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
            <h2 className="font-serif text-xl font-semibold text-foreground">
              Informasi Bengkel
            </h2>

            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-wood" />
                <div>
                  <p className="font-semibold text-foreground">Alamat Bengkel</p>
                  <p className="mt-0.5 text-muted">{profilUsaha.alamatLengkap}</p>
                  <a
                    href={profilUsaha.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs font-semibold text-wood-dark hover:underline"
                  >
                    Buka di Google Maps →
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-wood" />
                <div>
                  <p className="font-semibold text-foreground">Jam Operasional</p>
                  {profilUsaha.jamBuka.map((item) => (
                    <p key={item.hari} className="mt-0.5 text-muted">
                      {item.hari}: <span className="text-foreground">{item.jam}</span>
                    </p>
                  ))}
                </div>
              </li>

              <li className="flex items-start gap-3">
                <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-wood" />
                <div>
                  <p className="font-semibold text-foreground">Telepon &amp; WhatsApp</p>
                  <a
                    href={profilUsaha.teleponHref}
                    className="mt-0.5 block text-muted hover:text-foreground hover:underline"
                  >
                    {profilUsaha.teleponTampil}
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-6">
              <WhatsAppLink
                message="Halo Pak Sugiono, saya ingin menanyakan alamat dan jadwal kunjungan ke bengkel."
                trackingLocation="contact_card"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-3 text-sm font-semibold text-white hover:bg-whatsapp-dark"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Chat WhatsApp Langsung</span>
              </WhatsAppLink>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
            <iframe
              title={`Peta lokasi ${profilUsaha.nama}`}
              src={profilUsaha.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full border-0"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <KontakForm />
        </div>
      </div>
    </div>
  );
}
