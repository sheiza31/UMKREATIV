import type { RowDataPacket } from "mysql2/promise";
import { ensureDatabaseReady, getPool } from "@/app/lib/db";
import type { StudioSettings, TeamMemberItem } from "@/app/lib/user-utils";

export type { StudioSettings, TeamMemberItem };

interface SettingsRow extends RowDataPacket {
  id: string;
  studio_name: string;
  whatsapp_cs: string;
  branches: string;
  notify_revision_wa: number;
  notify_deadline_h1: number;
}

interface TeamRow extends RowDataPacket {
  id: string;
  name: string;
  email: string;
  division: string;
  role: string;
  initials: string;
}

const DEFAULT_SETTINGS: StudioSettings = {
  id: "default",
  studioName: "UMKREATIV Studio",
  whatsappCs: "0896-7355-7846",
  branches: "Jakarta • Bandung • Surabaya",
  notifyRevisionWa: true,
  notifyDeadlineH1: true,
};

const globalForSettings = globalThis as typeof globalThis & {
  __umkreativSettingsInitPromise?: Promise<void>;
};

async function ensureSettingsTables(): Promise<void> {
  await ensureDatabaseReady();

  if (!globalForSettings.__umkreativSettingsInitPromise) {
    globalForSettings.__umkreativSettingsInitPromise = (async () => {
      const pool = getPool();

      await pool.query(`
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

      const [rows] = await pool.query("SELECT COUNT(*) as total FROM studio_settings");
      const count = Number((rows as { total: number }[])[0]?.total ?? 0);
      if (count === 0) {
        await pool.query(
          `INSERT INTO studio_settings (id, studio_name, whatsapp_cs, branches, notify_revision_wa, notify_deadline_h1)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [
            DEFAULT_SETTINGS.id,
            DEFAULT_SETTINGS.studioName,
            DEFAULT_SETTINGS.whatsappCs,
            DEFAULT_SETTINGS.branches,
            1,
            1,
          ]
        );
      }
    })().catch((err) => {
      globalForSettings.__umkreativSettingsInitPromise = undefined;
      throw err;
    });
  }

  return globalForSettings.__umkreativSettingsInitPromise;
}

function mapSettingsRow(row: SettingsRow): StudioSettings {
  return {
    id: row.id,
    studioName: row.studio_name,
    whatsappCs: row.whatsapp_cs,
    branches: row.branches,
    notifyRevisionWa: Boolean(row.notify_revision_wa),
    notifyDeadlineH1: Boolean(row.notify_deadline_h1),
  };
}

export async function getStudioSettings(): Promise<StudioSettings> {
  await ensureSettingsTables();
  const pool = getPool();
  const [rows] = await pool.query<SettingsRow[]>(
    `SELECT id, studio_name, whatsapp_cs, branches, notify_revision_wa, notify_deadline_h1
     FROM studio_settings
     WHERE id = 'default'
     LIMIT 1`
  );
  if (rows.length === 0) return DEFAULT_SETTINGS;
  return mapSettingsRow(rows[0]);
}

export async function updateStudioSettings(
  patch: Partial<Omit<StudioSettings, "id">>
): Promise<StudioSettings> {
  await ensureSettingsTables();
  const current = await getStudioSettings();
  const next: StudioSettings = {
    id: "default",
    studioName: patch.studioName ?? current.studioName,
    whatsappCs: patch.whatsappCs ?? current.whatsappCs,
    branches: patch.branches ?? current.branches,
    notifyRevisionWa: patch.notifyRevisionWa ?? current.notifyRevisionWa,
    notifyDeadlineH1: patch.notifyDeadlineH1 ?? current.notifyDeadlineH1,
  };

  const pool = getPool();
  await pool.query(
    `UPDATE studio_settings
     SET studio_name = ?, whatsapp_cs = ?, branches = ?, notify_revision_wa = ?, notify_deadline_h1 = ?
     WHERE id = 'default'`,
    [
      next.studioName,
      next.whatsappCs,
      next.branches,
      next.notifyRevisionWa ? 1 : 0,
      next.notifyDeadlineH1 ? 1 : 0,
    ]
  );

  return next;
}

export async function listTeamMembers(): Promise<TeamMemberItem[]> {
  await ensureSettingsTables();
  const pool = getPool();
  const [rows] = await pool.query<TeamRow[]>(
    `SELECT id, name, email, division, role, initials
     FROM users
     ORDER BY created_at ASC, id ASC`
  );
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    email: r.email,
    division: r.division,
    role: r.role,
    initials: r.initials,
  }));
}
