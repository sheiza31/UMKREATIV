CREATE DATABASE IF NOT EXISTS db_umkreativ
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE db_umkreativ;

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
);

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
);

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
);

CREATE TABLE IF NOT EXISTS packages (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  price INT NOT NULL DEFAULT 0,
  description TEXT NOT NULL,
  orders_this_month INT NOT NULL DEFAULT 0,
  featured TINYINT(1) NOT NULL DEFAULT 0,
  card_bg VARCHAR(64) NOT NULL DEFAULT 'bg-light-surface',
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS invoices (
  id VARCHAR(64) PRIMARY KEY,
  invoice_no VARCHAR(32) NOT NULL,
  client VARCHAR(160) NOT NULL,
  package_name VARCHAR(120) NOT NULL,
  status ENUM('Lunas', 'DP 50%', 'Belum Bayar') NOT NULL DEFAULT 'Belum Bayar',
  amount INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS studio_settings (
  id VARCHAR(64) PRIMARY KEY,
  studio_name VARCHAR(160) NOT NULL,
  whatsapp_cs VARCHAR(40) NOT NULL,
  branches VARCHAR(200) NOT NULL,
  notify_revision_wa TINYINT(1) NOT NULL DEFAULT 1,
  notify_deadline_h1 TINYINT(1) NOT NULL DEFAULT 1,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
