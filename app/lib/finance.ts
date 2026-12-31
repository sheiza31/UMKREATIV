import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { ensureDatabaseReady, getPool } from "@/app/lib/db";
import type {
  InvoiceItem,
  InvoiceStatus,
  PackageItem,
} from "@/app/lib/finance-utils";

export type { InvoiceItem, InvoiceStatus, PackageItem };

interface PackageRow extends RowDataPacket {
  id: string;
  name: string;
  price: number;
  description: string;
  orders_this_month: number;
  featured: number;
  card_bg: string;
}

interface InvoiceRow extends RowDataPacket {
  id: string;
  invoice_no: string;
  client: string;
  package_name: string;
  status: InvoiceStatus;
  amount: number;
}

const globalForFinance = globalThis as typeof globalThis & {
  __umkreativFinanceInitPromise?: Promise<void>;
};

async function ensureFinanceTables(): Promise<void> {
  await ensureDatabaseReady();

  if (!globalForFinance.__umkreativFinanceInitPromise) {
    globalForFinance.__umkreativFinanceInitPromise = (async () => {
      const pool = getPool();

      await pool.query(`
        CREATE TABLE IF NOT EXISTS packages (
          id VARCHAR(64) PRIMARY KEY,
          name VARCHAR(120) NOT NULL,
          price INT NOT NULL DEFAULT 0,
          description TEXT NOT NULL,
          orders_this_month INT NOT NULL DEFAULT 0,
          featured TINYINT(1) NOT NULL DEFAULT 0,
          card_bg VARCHAR(64) NOT NULL DEFAULT 'bg-light-surface',
          sort_order INT NOT NULL DEFAULT 0
        )
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS invoices (
          id VARCHAR(64) PRIMARY KEY,
          invoice_no VARCHAR(32) NOT NULL,
          client VARCHAR(160) NOT NULL,
          package_name VARCHAR(120) NOT NULL,
          status ENUM('Lunas', 'DP 50%', 'Belum Bayar') NOT NULL DEFAULT 'Belum Bayar',
          amount INT NOT NULL DEFAULT 0,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);

      const [pkgRows] = await pool.query("SELECT COUNT(*) as total FROM packages");
      const pkgCount = Number((pkgRows as { total: number }[])[0]?.total ?? 0);
      if (pkgCount === 0) {
        const seedPackages = [
          [
            "pkg-starter",
            "Paket Starter",
            199000,
            "Identitas visual sederhana untuk usaha baru: 1 logo, palet warna, 2 template IG.",
            8,
            0,
            "bg-light-surface",
            1,
          ],
          [
            "pkg-tumbuh",
            "Paket Tumbuh",
            250000,
            "12 desain konten Instagram, desain feed promosi produk, & copywriting.",
            14,
            1,
            "bg-yellow-tint",
            2,
          ],
          [
            "pkg-juara",
            "Paket Juara",
            699000,
            "Logo, panduan font, 12 konten IG, 3 banner marketplace, & 1 label produk.",
            6,
            0,
            "bg-mint-tint",
            3,
          ],
        ];

        await pool.query(
          `INSERT INTO packages (id, name, price, description, orders_this_month, featured, card_bg, sort_order)
           VALUES ?`,
          [seedPackages]
        );
      }

      const [invRows] = await pool.query("SELECT COUNT(*) as total FROM invoices");
      const invCount = Number((invRows as { total: number }[])[0]?.total ?? 0);
      if (invCount === 0) {
        const seedInvoices = [
          ["inv-2409", "#INV-2409", "Kopi Sabang", "Paket Juara", "Lunas", 699000],
          ["inv-2408", "#INV-2408", "Dapur Bu Dewi", "Paket Tumbuh", "DP 50%", 250000],
          ["inv-2407", "#INV-2407", "Srikandi Modest", "Website & Toko Online", "Lunas", 1500000],
        ];

        await pool.query(
          `INSERT INTO invoices (id, invoice_no, client, package_name, status, amount)
           VALUES ?`,
          [seedInvoices]
        );
      }
    })().catch((err) => {
      globalForFinance.__umkreativFinanceInitPromise = undefined;
      throw err;
    });
  }

  return globalForFinance.__umkreativFinanceInitPromise;
}

function mapPackageRow(row: PackageRow): PackageItem {
  return {
    id: row.id,
    name: row.name,
    price: Number(row.price),
    description: row.description,
    ordersThisMonth: Number(row.orders_this_month),
    featured: Boolean(row.featured),
    cardBg: row.card_bg,
  };
}

function mapInvoiceRow(row: InvoiceRow): InvoiceItem {
  return {
    id: row.id,
    invoiceNo: row.invoice_no,
    client: row.client,
    packageName: row.package_name,
    status: row.status,
    amount: Number(row.amount),
  };
}

export async function listPackages(): Promise<PackageItem[]> {
  await ensureFinanceTables();
  const pool = getPool();
  const [rows] = await pool.query<PackageRow[]>(
    `SELECT id, name, price, description, orders_this_month, featured, card_bg
     FROM packages
     ORDER BY sort_order ASC, id ASC`
  );
  return rows.map(mapPackageRow);
}

export async function updatePackagePrice(
  id: string,
  price: number
): Promise<PackageItem | null> {
  await ensureFinanceTables();
  const pool = getPool();

  const [result] = await pool.query<ResultSetHeader>(
    `UPDATE packages SET price = ? WHERE id = ?`,
    [Math.round(price), id]
  );
  if (result.affectedRows === 0) return null;

  const [rows] = await pool.query<PackageRow[]>(
    `SELECT id, name, price, description, orders_this_month, featured, card_bg
     FROM packages
     WHERE id = ?
     LIMIT 1`,
    [id]
  );
  return rows.length > 0 ? mapPackageRow(rows[0]) : null;
}

export async function listInvoices(): Promise<InvoiceItem[]> {
  await ensureFinanceTables();
  const pool = getPool();
  const [rows] = await pool.query<InvoiceRow[]>(
    `SELECT id, invoice_no, client, package_name, status, amount
     FROM invoices
     ORDER BY created_at DESC, id DESC`
  );
  return rows.map(mapInvoiceRow);
}

export async function createInvoice(input: {
  client: string;
  packageName: string;
  status: InvoiceStatus;
  amount: number;
}): Promise<InvoiceItem> {
  await ensureFinanceTables();
  const pool = getPool();

  const [countRows] = await pool.query<RowDataPacket[]>(
    `SELECT COUNT(*) as total FROM invoices`
  );
  const total = Number(countRows[0]?.total ?? 0);

  const invoice: InvoiceItem = {
    id: `inv-${Date.now()}`,
    invoiceNo: `#INV-${2410 + total}`,
    client: input.client,
    packageName: input.packageName,
    status: input.status,
    amount: Math.round(input.amount),
  };

  await pool.query(
    `INSERT INTO invoices (id, invoice_no, client, package_name, status, amount)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      invoice.id,
      invoice.invoiceNo,
      invoice.client,
      invoice.packageName,
      invoice.status,
      invoice.amount,
    ]
  );

  return invoice;
}

export async function updateInvoiceStatus(
  id: string,
  status: InvoiceStatus
): Promise<InvoiceItem | null> {
  await ensureFinanceTables();
  const pool = getPool();

  const [result] = await pool.query<ResultSetHeader>(
    `UPDATE invoices SET status = ? WHERE id = ?`,
    [status, id]
  );
  if (result.affectedRows === 0) return null;

  const [rows] = await pool.query<InvoiceRow[]>(
    `SELECT id, invoice_no, client, package_name, status, amount
     FROM invoices
     WHERE id = ?
     LIMIT 1`,
    [id]
  );
  return rows.length > 0 ? mapInvoiceRow(rows[0]) : null;
}

export async function deleteInvoice(id: string): Promise<boolean> {
  await ensureFinanceTables();
  const pool = getPool();
  const [result] = await pool.query<ResultSetHeader>(
    `DELETE FROM invoices WHERE id = ?`,
    [id]
  );
  return result.affectedRows > 0;
}
