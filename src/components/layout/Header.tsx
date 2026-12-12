"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profilUsaha } from "@/content/profil";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

const navItems = [
  { href: "/", label: "Beranda" },
  { href: "/produk", label: "Katalog" },
  { href: "/galeri", label: "Galeri" },
  { href: "/pesan-custom", label: "Pesan Custom" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
];

export function Header() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-3 text-foreground"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-wood text-base font-bold text-white shadow-sm transition-colors group-hover:bg-wood-dark">
            PS
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
              {profilUsaha.nama}
            </span>
            <span className="text-xs text-muted">
              Pengrajin Kayu Solid • {profilUsaha.kota}
            </span>
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const aktif =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={aktif ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  aktif
                    ? "bg-surface-warm text-wood-dark"
                    : "text-muted hover:bg-surface-warm/70 hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppLink
            message="Halo Pak Sugiono, saya ingin bertanya tentang koleksi mebel kayu dari website."
            trackingLocation="header"
            className="hidden items-center gap-2 rounded-lg bg-whatsapp px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-whatsapp-dark sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Tanya WhatsApp</span>
          </WhatsAppLink>

          <button
            type="button"
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:bg-surface-warm lg:hidden"
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border bg-surface px-4 py-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const aktif =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={aktif ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    aktif
                      ? "bg-surface-warm text-wood-dark"
                      : "text-foreground hover:bg-surface-warm/70"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-border pt-4">
            <WhatsAppLink
              message="Halo Pak Sugiono, saya ingin konsultasi pesanan mebel kayu."
              trackingLocation="header_mobile"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Chat WhatsApp Sekarang</span>
            </WhatsAppLink>
          </div>
        </div>
      )}
    </header>
  );
}
