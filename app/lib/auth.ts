import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import type { RowDataPacket } from "mysql2/promise";
import { ensureDatabaseReady, getPool } from "@/app/lib/db";

export type Division = "admin" | "branding" | "sosmed" | "web";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  division: Division;
  whatsapp: string;
  role: string;
  initials: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  division: Division;
  role: string;
  initials: string;
}

export const SESSION_COOKIE_NAME = "umkreativ_session";

const DIVISION_ROLE_MAP: Record<Division, string> = {
  admin: "Admin Proyek",
  branding: "Desainer Branding",
  sosmed: "Kreator Konten",
  web: "Web & Marketplace",
};

interface UserRow extends RowDataPacket {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  division: Division;
  whatsapp: string;
  role: string;
  initials: string;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "UK";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function getRoleLabel(division: Division): string {
  return DIVISION_ROLE_MAP[division] ?? "Tim Studio";
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  try {
    const keyBuffer = Buffer.from(keyHex, "hex");
    const derived = scryptSync(password, salt, 64);
    if (keyBuffer.length !== derived.length) return false;
    return timingSafeEqual(keyBuffer, derived);
  } catch {
    return false;
  }
}

function mapUserRow(row: UserRow): UserRecord {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    passwordHash: row.password_hash,
    division: row.division,
    whatsapp: row.whatsapp,
    role: row.role,
    initials: row.initials,
  };
}

export async function findUserByEmail(email: string): Promise<UserRecord | null> {
  await ensureDatabaseReady();
  const normalizedEmail = email.trim().toLowerCase();
  const pool = getPool();
  const [rows] = await pool.query<UserRow[]>(
    `SELECT id, name, email, password_hash, division, whatsapp, role, initials
     FROM users
     WHERE email = ?
     LIMIT 1`,
    [normalizedEmail]
  );

  if (rows.length === 0) return null;
  return mapUserRow(rows[0]);
}

export async function createUser(input: {
  name: string;
  email: string;
  password: string;
  division: Division;
  whatsapp: string;
}): Promise<UserRecord> {
  await ensureDatabaseReady();
  const normalizedEmail = input.email.trim().toLowerCase();
  const user: UserRecord = {
    id: `usr-${Date.now()}`,
    name: input.name.trim(),
    email: normalizedEmail,
    passwordHash: hashPassword(input.password),
    division: input.division,
    whatsapp: input.whatsapp.trim(),
    role: getRoleLabel(input.division),
    initials: getInitials(input.name),
  };

  const pool = getPool();
  await pool.query(
    `INSERT INTO users (id, name, email, password_hash, division, whatsapp, role, initials)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      user.id,
      user.name,
      user.email,
      user.passwordHash,
      user.division,
      user.whatsapp,
      user.role,
      user.initials,
    ]
  );

  return user;
}

export function toSessionUser(user: UserRecord): SessionUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    division: user.division,
    role: user.role,
    initials: user.initials,
  };
}

export function encodeSession(user: SessionUser): string {
  return Buffer.from(JSON.stringify(user), "utf8").toString("base64url");
}

export function decodeSession(token: string | undefined): SessionUser | null {
  if (!token) return null;
  try {
    const parsed = JSON.parse(Buffer.from(token, "base64url").toString("utf8"));
    if (
      parsed &&
      typeof parsed.email === "string" &&
      typeof parsed.name === "string"
    ) {
      return parsed as SessionUser;
    }
    return null;
  } catch {
    return null;
  }
}
