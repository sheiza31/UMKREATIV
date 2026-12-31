import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { ensureDatabaseReady, getPool } from "@/app/lib/db";
import {
  formatWhatsAppUrl,
  getClientInitials,
  getDefaultValueForPackage,
  type ProjectItem,
} from "@/app/lib/project-utils";

export {
  formatWhatsAppUrl,
  getClientInitials,
  getDefaultValueForPackage,
  type ProjectItem,
};

interface ProjectRow extends RowDataPacket {
  id: string;
  code: string;
  client: string;
  owner: string | null;
  city: string | null;
  category: string;
  whatsapp: string;
  package_name: string;
  division: string;
  brief: string;
  pic: string;
  deadline: string;
  value: string;
  status: ProjectItem["status"];
}

function mapProjectRow(row: ProjectRow): ProjectItem {
  return {
    id: row.id,
    code: row.code,
    client: row.client,
    owner: row.owner ?? undefined,
    city: row.city ?? undefined,
    category: row.category,
    whatsapp: row.whatsapp,
    packageName: row.package_name,
    division: row.division,
    brief: row.brief,
    pic: row.pic,
    deadline: row.deadline,
    value: row.value,
    status: row.status,
  };
}

export async function listProjects(): Promise<ProjectItem[]> {
  await ensureDatabaseReady();
  const pool = getPool();
  const [rows] = await pool.query<ProjectRow[]>(
    `SELECT id, code, client, owner, city, category, whatsapp, package_name,
            division, brief, pic, deadline, value, status
     FROM projects
     ORDER BY created_at DESC, id DESC`
  );
  return rows.map(mapProjectRow);
}

export async function createProject(input: {
  client: string;
  owner?: string;
  city?: string;
  category: string;
  whatsapp: string;
  packageName: string;
  division: string;
  brief: string;
  pic: string;
  deadline: string;
}): Promise<ProjectItem> {
  await ensureDatabaseReady();
  const pool = getPool();

  const [countRows] = await pool.query<RowDataPacket[]>(
    `SELECT COUNT(*) as total FROM projects`
  );
  const total = Number(countRows[0]?.total ?? 0);

  const project: ProjectItem = {
    id: `prj-${Date.now()}`,
    code: `#UMK-${2412 + total}`,
    client: input.client,
    owner: input.owner || undefined,
    city: input.city || undefined,
    category: input.category,
    whatsapp: input.whatsapp,
    packageName: input.packageName,
    division: input.division,
    brief: input.brief,
    pic: input.pic,
    deadline: input.deadline,
    value: getDefaultValueForPackage(input.packageName),
    status: "brief",
  };

  await pool.query(
    `INSERT INTO projects
      (id, code, client, owner, city, category, whatsapp, package_name, division, brief, pic, deadline, value, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      project.id,
      project.code,
      project.client,
      project.owner ?? null,
      project.city ?? null,
      project.category ?? "Kuliner",
      project.whatsapp,
      project.packageName,
      project.division,
      project.brief,
      project.pic,
      project.deadline,
      project.value,
      project.status,
    ]
  );

  return project;
}

export async function updateProjectStatus(
  id: string,
  status: ProjectItem["status"]
): Promise<ProjectItem | null> {
  await ensureDatabaseReady();
  const pool = getPool();

  const [result] = await pool.query<ResultSetHeader>(
    `UPDATE projects SET status = ? WHERE id = ?`,
    [status, id]
  );
  if (result.affectedRows === 0) return null;

  const [rows] = await pool.query<ProjectRow[]>(
    `SELECT id, code, client, owner, city, category, whatsapp, package_name,
            division, brief, pic, deadline, value, status
     FROM projects
     WHERE id = ?
     LIMIT 1`,
    [id]
  );

  return rows.length > 0 ? mapProjectRow(rows[0]) : null;
}

export async function deleteProject(id: string): Promise<boolean> {
  await ensureDatabaseReady();
  const pool = getPool();
  const [result] = await pool.query<ResultSetHeader>(
    `DELETE FROM projects WHERE id = ?`,
    [id]
  );
  return result.affectedRows > 0;
}
