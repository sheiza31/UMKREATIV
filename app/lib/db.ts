import mysql, { type Pool } from "mysql2/promise";

import { randomBytes, scryptSync } from "node:crypto";

const globalForDb = globalThis as typeof globalThis & {
  __umkreativMysqlPool?: Pool;
  __umkreativDbInitPromise?: Promise<void>;
};

export function getDbConfig() {
  const host = process.env.DB_HOST?.trim() || "127.0.0.1";
  const port = Number(process.env.DB_PORT?.trim() || "3306");
  const user = process.env.DB_USER?.trim() || "root";
  const password = process.env.DB_PASSWORD ?? "";
  const database = process.env.DB_NAME?.trim() || "db_umkreativ";
  const shouldUseSsl =
    process.env.DB_SSL?.trim().toLowerCase() === "true" ||
    host.includes("aivencloud.com");

  const ssl = shouldUseSsl
    ? {
        rejectUnauthorized: false,
        ...(process.env.DB_CA_CERT
          ? { ca: process.env.DB_CA_CERT.replace(/\\n/g, "\n") }
          : {}),
      }
    : undefined;

  return {
    host,
    port,
    user,
    password,
    database,
    ...(ssl ? { ssl } : {}),
  };
}

export function getPool(): Pool {
  if (!globalForDb.__umkreativMysqlPool) {
    globalForDb.__umkreativMysqlPool = mysql.createPool({
      ...getDbConfig(),
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
    });
  }
  return globalForDb.__umkreativMysqlPool;
}

function hashSeedPassword(plain: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(plain, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export async function ensureDatabaseReady(): Promise<void> {
  if (!globalForDb.__umkreativDbInitPromise) {
    globalForDb.__umkreativDbInitPromise = (async () => {
      const pool = getPool();

      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id VARCHAR(64) PRIMARY KEY,
          name VARCHAR(120) NOT NULL,
          email VARCHAR(160) NOT NULL UNIQUE,
          password_hash VARCHAR(255) NOT NULL,
          division ENUM('admin', 'branding', 'sosmed', 'web') NOT NULL DEFAULT 'admin',
          whatsapp VARCHAR(40) NOT NULL DEFAULT '',
          role VARCHAR(80) NOT NULL DEFAULT 'Admin Proyek',
          initials VARCHAR(8) NOT NULL DEFAULT 'UK',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS projects (
          id VARCHAR(64) PRIMARY KEY,
          code VARCHAR(32) NOT NULL,
          client VARCHAR(160) NOT NULL,
          owner VARCHAR(120) NULL,
          city VARCHAR(120) NULL,
          category VARCHAR(80) NOT NULL DEFAULT 'Kuliner',
          whatsapp VARCHAR(40) NOT NULL,
          package_name VARCHAR(80) NOT NULL,
          division VARCHAR(80) NOT NULL,
          brief TEXT NOT NULL,
          pic VARCHAR(80) NOT NULL DEFAULT 'Belum',
          deadline VARCHAR(64) NOT NULL DEFAULT 'Segera',
          value VARCHAR(64) NOT NULL DEFAULT 'Rp 350.000',
          status ENUM('brief', 'progress', 'revision', 'done') NOT NULL DEFAULT 'brief',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS content_schedules (
          id VARCHAR(64) PRIMARY KEY,
          day VARCHAR(32) NOT NULL,
          date VARCHAR(32) NOT NULL,
          time VARCHAR(32) NOT NULL,
          channel ENUM('TikTok / Reels', 'Instagram Feed', 'Shopee / Tokped') NOT NULL,
          platform_badge VARCHAR(64) NOT NULL,
          title VARCHAR(200) NOT NULL,
          description TEXT NOT NULL,
          pic VARCHAR(80) NOT NULL DEFAULT 'Tim Studio',
          status ENUM('Siap Posting', 'Butuh Caption', 'Terjadwal', 'Tayang') NOT NULL DEFAULT 'Terjadwal',
          date_bg VARCHAR(64) NOT NULL DEFAULT 'bg-brand-yellow',
          badge_bg VARCHAR(64) NOT NULL DEFAULT 'bg-brand-pink',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);

      const [userRows] = await pool.query("SELECT COUNT(*) as total FROM users");
      const userCount = Number((userRows as { total: number }[])[0]?.total ?? 0);
      if (userCount === 0) {
        await pool.query(
          `INSERT INTO users (id, name, email, password_hash, division, whatsapp, role, initials)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            "usr-1",
            "Raka Pratama",
            "raka@umkreativ.id",
            hashSeedPassword("satset2026"),
            "admin",
            "081234567890",
            "Lead Studio",
            "RP",
          ]
        );
      }

      const [projectRows] = await pool.query("SELECT COUNT(*) as total FROM projects");
      const projectCount = Number((projectRows as { total: number }[])[0]?.total ?? 0);
      if (projectCount === 0) {
        const seedProjects = [
          ["prj-2411", "#UMK-2411", "Warung Mba Yanti", "Mba Yanti", "Jakarta", "Kuliner", "0812-3456-7891", "Paket Starter", "Branding", "Logo warung ayam geprek & 2 template feed promo.", "Belum", "5 Jan", "Rp 199.000", "brief"],
          ["prj-2410", "#UMK-2410", "Gudang Kaos Polos", "Mas Bayu", "Tangerang", "Fashion", "0878-5510-2201", "Marketplace", "Kemasan & Web", "Banner Shopee Payday & infografis bahan katun.", "Bima S.", "6 Jan", "Rp 350.000", "brief"],
          ["prj-2409", "#UMK-2409", "Kopi Sabang", "Pak Hendra", "Bandung", "Kuliner", "0812-2211-8890", "Paket Juara", "Branding", "Rebranding kedai & kemasan biji kopi 250gr.", "Nadia K.", "2 Jan", "Rp 699.000", "progress"],
          ["prj-2407", "#UMK-2407", "Srikandi Modest", "Mbak Tari", "Jakarta", "Fashion", "0856-7782-1200", "Web Katalog", "Kemasan & Web", "Website mobile-first & tombol direct WhatsApp.", "Raka P.", "4 Jan", "Rp 1.500.000", "progress"],
          ["prj-2408", "#UMK-2408", "Dapur Bu Dewi", "Bu Dewi", "Surabaya", "Kuliner", "0813-9901-4432", "Paket Tumbuh", "Branding", "Perbesar font varian Sambal Cumi di label toples.", "Nadia K.", "31 Des", "Rp 250.000", "revision"],
          ["prj-2405", "#UMK-2405", "Bakmi Mbah Noto", "Mbah Noto", "Solo", "Kuliner", "0813-4567-8902", "Paket Starter", "Branding", "Penyesuaian warna merah-kuning spanduk gerai.", "Bima S.", "31 Des", "Rp 199.000", "revision"],
          ["prj-2406", "#UMK-2406", "Keripik Mas Gareng", "Mas Gareng", "Malang", "Kuliner", "0821-3349-9012", "Desain Kemasan", "Kemasan & Web", "Kemasan standing pouch siap cetak PDF.", "Nadia K.", "29 Des", "Rp 699.000", "done"],
          ["prj-2404", "#UMK-2404", "SkinNara Herb", "Mbak Rania", "Jogja", "Skincare", "0819-4420-3109", "Lunas", "Sosmed & Reels", "12 konten Reels & TikTok FYP bulan Desember.", "Bima S.", "27 Des", "Rp 499.000", "done"],
        ];

        await pool.query(
          `INSERT INTO projects (id, code, client, owner, city, category, whatsapp, package_name, division, brief, pic, deadline, value, status)
           VALUES ?`,
          [seedProjects]
        );
      }

      const [scheduleRows] = await pool.query("SELECT COUNT(*) as total FROM content_schedules");
      const scheduleCount = Number((scheduleRows as { total: number }[])[0]?.total ?? 0);
      if (scheduleCount === 0) {
        const seedSchedules = [
          ["sch-1", "RABU", "30 Des", "18:30 WIB", "TikTok / Reels", "TikTok Reels", "Dapur Bu Dewi — Video Sambal Cumi Viral", 'Hook: "Pedasnya bikin nambah nasi 3 piring!"', "Bima S.", "Siap Posting", "bg-brand-yellow", "bg-brand-pink"],
          ["sch-2", "KAMIS", "31 Des", "11:00 WIB", "Instagram Feed", "IG Carousel", "Kopi Sabang — Promo Tahun Baru Beli 2 Gratis 1", "6 slide promo cabang Bandung", "Nadia K.", "Butuh Caption", "bg-mint-tint", "bg-brand-mint"],
          ["sch-3", "JUMAT", "1 Jan", "09:00 WIB", "Shopee / Tokped", "Shopee Banner", "Gudang Kaos Polos — Kampanye Awal Tahun", "Banner utama toko & 4 foto variasi warna", "Bima S.", "Terjadwal", "bg-pink-tint", "bg-yellow-tint"],
          ["sch-4", "SABTU", "2 Jan", "19:00 WIB", "TikTok / Reels", "IG Reels", "Srikandi Modest — Lookbook Koleksi Terbaru", "Cuplikan editorial studio & link katalog web", "Raka P.", "Siap Posting", "bg-yellow-tint", "bg-brand-pink"],
        ];

        await pool.query(
          `INSERT INTO content_schedules (id, day, date, time, channel, platform_badge, title, description, pic, status, date_bg, badge_bg)
           VALUES ?`,
          [seedSchedules]
        );
      }
    })().catch((err) => {
      globalForDb.__umkreativDbInitPromise = undefined;
      throw err;
    });
  }

  return globalForDb.__umkreativDbInitPromise;
}



const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 5,
  ssl: {
    ca: process.env.DB_CA_CERT,
  },
});

export default pool;
