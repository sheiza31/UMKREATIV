import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomBytes, scryptSync } from "node:crypto";
import mysql from "mysql2/promise";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadEnvLocal() {
  const envPath = path.join(__dirname, "..", ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    if (!line || line.trim().startsWith("#")) continue;
    const idx = line.indexOf("=");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

function hashPassword(plain) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(plain, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

async function main() {
  loadEnvLocal();

  const host = process.env.DB_HOST || "127.0.0.1";
  const port = Number(process.env.DB_PORT || "3306");
  const user = process.env.DB_USER || "root";
  const password = process.env.DB_PASSWORD || "";
  const database = process.env.DB_NAME || "db_umkreativ";
  const useSsl = process.env.DB_SSL === "true" || host.includes("aivencloud.com");

  const conn = await mysql.createConnection({
    host,
    port,
    user,
    password,
    database,
    ...(useSsl ? { ssl: { rejectUnauthorized: false } } : {}),
  });

  console.log(`CONNECTED: ${host}:${port}/${database} (SSL=${useSsl})`);

  await conn.query(`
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

  await conn.query(`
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

  await conn.query(`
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

  await conn.query(`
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

  await conn.query(`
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

  await conn.query(`
    CREATE TABLE IF NOT EXISTS studio_settings (
      id VARCHAR(64) PRIMARY KEY,
      studio_name VARCHAR(160) NOT NULL,
      whatsapp_cs VARCHAR(40) NOT NULL,
      branches VARCHAR(200) NOT NULL,
      notify_revision_wa TINYINT(1) NOT NULL DEFAULT 1,
      notify_deadline_h1 TINYINT(1) NOT NULL DEFAULT 1,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  const [u] = await conn.query("SELECT COUNT(*) as c FROM users");
  if (u[0].c === 0) {
    await conn.query(
      "INSERT INTO users (id,name,email,password_hash,division,whatsapp,role,initials) VALUES (?,?,?,?,?,?,?,?)",
      ["usr-1", "Raka Pratama", "raka@umkreativ.id", hashPassword("satset2026"), "admin", "081234567890", "Lead Studio", "RP"]
    );
  }

  const [p] = await conn.query("SELECT COUNT(*) as c FROM projects");
  if (p[0].c === 0) {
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
    await conn.query(
      "INSERT INTO projects (id,code,client,owner,city,category,whatsapp,package_name,division,brief,pic,deadline,value,status) VALUES ?",
      [seedProjects]
    );
  }

  const [s] = await conn.query("SELECT COUNT(*) as c FROM content_schedules");
  if (s[0].c === 0) {
    const seedSchedules = [
      ["sch-1", "RABU", "30 Des", "18:30 WIB", "TikTok / Reels", "TikTok Reels", "Dapur Bu Dewi — Video Sambal Cumi Viral", 'Hook: "Pedasnya bikin nambah nasi 3 piring!"', "Bima S.", "Siap Posting", "bg-brand-yellow", "bg-brand-pink"],
      ["sch-2", "KAMIS", "31 Des", "11:00 WIB", "Instagram Feed", "IG Carousel", "Kopi Sabang — Promo Tahun Baru Beli 2 Gratis 1", "6 slide promo cabang Bandung", "Nadia K.", "Butuh Caption", "bg-mint-tint", "bg-brand-mint"],
      ["sch-3", "JUMAT", "1 Jan", "09:00 WIB", "Shopee / Tokped", "Shopee Banner", "Gudang Kaos Polos — Kampanye Awal Tahun", "Banner utama toko & 4 foto variasi warna", "Bima S.", "Terjadwal", "bg-pink-tint", "bg-yellow-tint"],
      ["sch-4", "SABTU", "2 Jan", "19:00 WIB", "TikTok / Reels", "IG Reels", "Srikandi Modest — Lookbook Koleksi Terbaru", "Cuplikan editorial studio & link katalog web", "Raka P.", "Siap Posting", "bg-yellow-tint", "bg-brand-pink"],
    ];
    await conn.query(
      "INSERT INTO content_schedules (id,day,date,time,channel,platform_badge,title,description,pic,status,date_bg,badge_bg) VALUES ?",
      [seedSchedules]
    );
  }

  const [pk] = await conn.query("SELECT COUNT(*) as c FROM packages");
  if (pk[0].c === 0) {
    const seedPackages = [
      ["pkg-starter", "Paket Starter", 199000, "Identitas visual sederhana untuk usaha baru: 1 logo, palet warna, 2 template IG.", 8, 0, "bg-light-surface", 1],
      ["pkg-tumbuh", "Paket Tumbuh", 250000, "12 desain konten Instagram, desain feed promosi produk, & copywriting.", 14, 1, "bg-yellow-tint", 2],
      ["pkg-juara", "Paket Juara", 699000, "Logo, panduan font, 12 konten IG, 3 banner marketplace, & 1 label produk.", 6, 0, "bg-mint-tint", 3],
    ];
    await conn.query(
      "INSERT INTO packages (id,name,price,description,orders_this_month,featured,card_bg,sort_order) VALUES ?",
      [seedPackages]
    );
  }

  const [iv] = await conn.query("SELECT COUNT(*) as c FROM invoices");
  if (iv[0].c === 0) {
    const seedInvoices = [
      ["inv-2409", "#INV-2409", "Kopi Sabang", "Paket Juara", "Lunas", 699000],
      ["inv-2408", "#INV-2408", "Dapur Bu Dewi", "Paket Tumbuh", "DP 50%", 250000],
      ["inv-2407", "#INV-2407", "Srikandi Modest", "Website & Toko Online", "Lunas", 1500000],
    ];
    await conn.query(
      "INSERT INTO invoices (id,invoice_no,client,package_name,status,amount) VALUES ?",
      [seedInvoices]
    );
  }

  const [st] = await conn.query("SELECT COUNT(*) as c FROM studio_settings");
  if (st[0].c === 0) {
    await conn.query(
      "INSERT INTO studio_settings (id,studio_name,whatsapp_cs,branches,notify_revision_wa,notify_deadline_h1) VALUES (?,?,?,?,?,?)",
      ["default", "UMKREATIV Studio", "0896-7355-7846", "Jakarta • Bandung • Surabaya", 1, 1]
    );
  }

  const [tables] = await conn.query("SHOW TABLES");
  console.log("TABLES READY:", tables.map((r) => Object.values(r)[0]).join(", "));
  await conn.end();
}

main().catch((err) => {
  console.error("MYSQL ERROR:", err.message);
  process.exit(1);
});
