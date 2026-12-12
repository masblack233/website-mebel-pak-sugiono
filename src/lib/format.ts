export function formatRupiah(nominal: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nominal);
}

export function formatHargaProduk(harga?: number, hargaKisaran?: string): string {
  if (hargaKisaran) {
    return hargaKisaran;
  }
  if (typeof harga === "number") {
    return formatRupiah(harga);
  }
  return "Hubungi untuk harga";
}
