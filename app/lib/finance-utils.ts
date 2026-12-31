export type InvoiceStatus = "Lunas" | "DP 50%" | "Belum Bayar";

export interface PackageItem {
  id: string;
  name: string;
  price: number;
  description: string;
  ordersThisMonth: number;
  featured: boolean;
  cardBg: string;
}

export interface InvoiceItem {
  id: string;
  invoiceNo: string;
  client: string;
  packageName: string;
  status: InvoiceStatus;
  amount: number;
}

export function formatRupiah(amount: number): string {
  return `Rp ${Math.round(amount).toLocaleString("id-ID")}`;
}
