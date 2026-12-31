import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { ensureDatabaseReady, getPool } from "@/app/lib/db";

export type ContentChannel =
  | "TikTok / Reels"
  | "Instagram Feed"
  | "Shopee / Tokped";

export type ScheduleStatus =
  | "Siap Posting"
  | "Butuh Caption"
  | "Terjadwal"
  | "Tayang";

export interface ContentScheduleItem {
  id: string;
  day: string;
  date: string;
  time: string;
  channel: ContentChannel;
  platformBadge: string;
  title: string;
  description: string;
  pic: string;
  status: ScheduleStatus;
  dateBg: string;
  badgeBg: string;
}

interface ScheduleRow extends RowDataPacket {
  id: string;
  day: string;
  date: string;
  time: string;
  channel: ContentChannel;
  platform_badge: string;
  title: string;
  description: string;
  pic: string;
  status: ScheduleStatus;
  date_bg: string;
  badge_bg: string;
}

export const CHANNEL_STYLE_MAP: Record<
  ContentChannel,
  { dateBg: string; badgeBg: string; defaultBadge: string }
> = {
  "TikTok / Reels": {
    dateBg: "bg-brand-yellow",
    badgeBg: "bg-brand-pink",
    defaultBadge: "TikTok Reels",
  },
  "Instagram Feed": {
    dateBg: "bg-mint-tint",
    badgeBg: "bg-brand-mint",
    defaultBadge: "IG Carousel",
  },
  "Shopee / Tokped": {
    dateBg: "bg-pink-tint",
    badgeBg: "bg-yellow-tint",
    defaultBadge: "Shopee Banner",
  },
};

function mapScheduleRow(row: ScheduleRow): ContentScheduleItem {
  return {
    id: row.id,
    day: row.day,
    date: row.date,
    time: row.time,
    channel: row.channel,
    platformBadge: row.platform_badge,
    title: row.title,
    description: row.description,
    pic: row.pic,
    status: row.status,
    dateBg: row.date_bg,
    badgeBg: row.badge_bg,
  };
}

export async function listSchedules(): Promise<ContentScheduleItem[]> {
  await ensureDatabaseReady();
  const pool = getPool();
  const [rows] = await pool.query<ScheduleRow[]>(
    `SELECT id, day, date, time, channel, platform_badge, title,
            description, pic, status, date_bg, badge_bg
     FROM content_schedules
     ORDER BY created_at DESC, id DESC`
  );
  return rows.map(mapScheduleRow);
}

export async function createSchedule(input: {
  day: string;
  date: string;
  time: string;
  channel: ContentChannel;
  platformBadge: string;
  title: string;
  description: string;
  pic: string;
  status: ScheduleStatus;
}): Promise<ContentScheduleItem> {
  await ensureDatabaseReady();
  const style = CHANNEL_STYLE_MAP[input.channel];
  const schedule: ContentScheduleItem = {
    id: `sch-${Date.now()}`,
    day: input.day,
    date: input.date,
    time: input.time,
    channel: input.channel,
    platformBadge: input.platformBadge,
    title: input.title,
    description: input.description,
    pic: input.pic,
    status: input.status,
    dateBg: style.dateBg,
    badgeBg: style.badgeBg,
  };

  const pool = getPool();
  await pool.query(
    `INSERT INTO content_schedules
      (id, day, date, time, channel, platform_badge, title, description, pic, status, date_bg, badge_bg)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      schedule.id,
      schedule.day,
      schedule.date,
      schedule.time,
      schedule.channel,
      schedule.platformBadge,
      schedule.title,
      schedule.description,
      schedule.pic,
      schedule.status,
      schedule.dateBg,
      schedule.badgeBg,
    ]
  );

  return schedule;
}

export async function updateScheduleStatus(
  id: string,
  status: ScheduleStatus
): Promise<ContentScheduleItem | null> {
  await ensureDatabaseReady();
  const pool = getPool();

  const [result] = await pool.query<ResultSetHeader>(
    `UPDATE content_schedules SET status = ? WHERE id = ?`,
    [status, id]
  );
  if (result.affectedRows === 0) return null;

  const [rows] = await pool.query<ScheduleRow[]>(
    `SELECT id, day, date, time, channel, platform_badge, title,
            description, pic, status, date_bg, badge_bg
     FROM content_schedules
     WHERE id = ?
     LIMIT 1`,
    [id]
  );

  return rows.length > 0 ? mapScheduleRow(rows[0]) : null;
}

export async function deleteSchedule(id: string): Promise<boolean> {
  await ensureDatabaseReady();
  const pool = getPool();
  const [result] = await pool.query<ResultSetHeader>(
    `DELETE FROM content_schedules WHERE id = ?`,
    [id]
  );
  return result.affectedRows > 0;
}
