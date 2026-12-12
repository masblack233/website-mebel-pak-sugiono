import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  daftarProduk,
  getProdukBySlug,
  getProdukTerkait,
  labelKategori,
} from "@/content/produk";
import { profilUsaha } from "@/content/profil";
import { formatHargaProduk } from "@/lib/format";
import { buildPageMetadata, buildProductJsonLd } from "@/lib/seo";
import { buildProdukWhatsAppMessage } from "@/lib/whatsapp";
import {
  CheckIcon,
  ChevronRightIcon,
  RulerIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { ProductCard } from "@/components/produk/ProductCard";
import { ProductGallery } from "@/components/produk/ProductGallery";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return daftarProduk.map((produk) => ({
    slug: produk.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const produk = getProdukBySlug(slug);

  if (!produk) {
    return buildPageMetadata({
      title: "Produk Tidak Ditemukan",
      description: "Produk yang Anda cari tidak tersedia di katalog.",
      path: `/produk/${slug}`,
    });
  }

  return buildPageMetadata({
    title: produk.nama,
    description: `${produk.nama} berbahan ${produk.jenisKayu}, ukuran ${produk.dimensi}. ${produk.deskripsi.slice(0, 110)}...`,
    path: `/produk/${produk.slug}`,
    image: produk.foto[0]?.src,
  });
}

export default async function DetailProdukPage({ params }: Props) {
  const { slug } = await params;
  const produk = getProdukBySlug(slug);

  if (!produk) {
    notFound();
  }

  const hargaTampil = formatHargaProduk(produk.harga, produk.hargaKisaran);
  const terkait = getProdukTerkait(produk, 3);
  const productJsonLd = buildProductJsonLd(produk);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-muted">
        <Link href="/" className="hover:text-foreground hover:underline">
          Beranda
        </Link>
        <ChevronRightIcon className="h-4 w-4" />
        <Link href="/produk" className="hover:text-foreground hover:underline">
          Katalog
        </Link>
        <ChevronRightIcon className="h-4 w-4" />
        <Link
          href={`/produk?kategori=${produk.kategori}`}
          className="hover:text-foreground hover:underline"
        >
          {labelKategori[produk.kategori]}
        </Link>
        <ChevronRightIcon className="h-4 w-4" />
        <span className="font-medium text-foreground">{produk.nama}</span>
      </nav>

      {/* Main product layout */}
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <ProductGallery fotos={produk.foto} namaProduk={produk.nama} />
        </div>

        <div className="lg:col-span-5">
          <span className="inline-block rounded-full bg-surface-warm px-3 py-1 text-xs font-semibold text-wood-dark">
            {labelKategori[produk.kategori]}
          </span>
          <h1 className="mt-3 font-serif text-2xl font-semibold text-foreground sm:text-3xl">
            {produk.nama}
          </h1>

          <div className="mt-4 rounded-xl border border-border bg-surface-warm/70 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              Perkiraan Harga Bengkel
            </p>
            <p className="mt-1 text-2xl font-bold text-wood-dark">
              {hargaTampil}
            </p>
            <p className="mt-1 text-xs text-muted">
              Harga menyesuaikan pilihan ukuran, tingkat ketebalan kayu, dan jarak pengiriman.
            </p>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-foreground sm:text-base">
            {produk.deskripsi}
          </p>

          {/* Spesifikasi Produk (FR-30) */}
          <div className="mt-6 rounded-2xl border border-border bg-surface p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-wood-dark">
              Spesifikasi Teknis
            </h2>
            <dl className="mt-3 divide-y divide-border text-sm">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-muted">Jenis Kayu</dt>
                <dd className="text-right font-medium text-foreground">
                  {produk.jenisKayu}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-muted">Dimensi</dt>
                <dd className="text-right font-medium text-foreground">
                  {produk.dimensi}
                </dd>
              </div>
              {produk.finishing && (
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted">Finishing</dt>
                  <dd className="text-right font-medium text-foreground">
                    {produk.finishing}
                  </dd>
                </div>
              )}
              {produk.berat && (
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted">Perkiraan Berat</dt>
                  <dd className="text-right font-medium text-foreground">
                    {produk.berat}
                  </dd>
                </div>
              )}
              {produk.estimasiPengerjaan && (
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-muted">Estimasi Pengerjaan</dt>
                  <dd className="text-right font-medium text-foreground">
                    {produk.estimasiPengerjaan}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {/* Keunggulan produk */}
          <ul className="mt-5 space-y-2 text-sm text-muted">
            {produk.keunggulan.map((poin) => (
              <li key={poin} className="flex items-start gap-2">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-wood" />
                <span>{poin}</span>
              </li>
            ))}
          </ul>

          {/* CTA WhatsApp */}
          <div className="mt-6 space-y-3">
            <WhatsAppLink
              message={buildProdukWhatsAppMessage(produk.nama)}
              trackingLocation="product_detail_primary"
              trackingLabel={produk.slug}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Tanya / Pesan Produk Ini via WhatsApp</span>
            </WhatsAppLink>

            <Link
              href="/pesan-custom"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface-warm"
            >
              <RulerIcon className="h-4 w-4 text-wood" />
              <span>Ingin Ubah Ukuran? Pesan Custom</span>
            </Link>
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-border bg-surface p-4 text-xs text-muted">
            <ShieldCheckIcon className="h-5 w-5 shrink-0 text-wood" />
            <p>
              <strong className="text-foreground">{profilUsaha.garansi.judul}.</strong>{" "}
              {profilUsaha.pengiriman.ringkasan}
            </p>
          </div>
        </div>
      </div>

      {/* Produk Terkait (FR-31) */}
      <section className="mt-16 border-t border-border pt-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-wood">
              Pilihan Lainnya
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-foreground">
              Produk Terkait dari Bengkel Kami
            </h2>
          </div>
          <Link
            href="/produk"
            className="text-sm font-semibold text-wood-dark hover:underline"
          >
            Semua Produk
          </Link>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {terkait.map((item) => (
            <ProductCard key={item.slug} produk={item} />
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd),
        }}
      />
    </div>
  );
}
