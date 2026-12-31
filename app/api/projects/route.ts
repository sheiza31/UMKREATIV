import { NextResponse } from "next/server";
import {
  createProject,
  deleteProject,
  listProjects,
  updateProjectStatus,
  type ProjectItem,
} from "@/app/lib/projects";

export type { ProjectItem };

const VALID_STATUSES: ProjectItem["status"][] = [
  "brief",
  "progress",
  "revision",
  "done",
];

export async function GET() {
  try {
    const projects = await listProjects();
    return NextResponse.json({ projects }, { status: 200 });
  } catch (err) {
    console.error("[GET /api/projects]", err);
    return NextResponse.json(
      { error: "Gagal mengambil data proyek dari database MySQL." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const client = typeof body.client === "string" ? body.client.trim() : "";
    const owner = typeof body.owner === "string" ? body.owner.trim() : "";
    const city = typeof body.city === "string" ? body.city.trim() : "";
    const category =
      typeof body.category === "string" && body.category.trim()
        ? body.category.trim()
        : "Kuliner";
    const whatsapp = typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";
    const packageName =
      typeof body.packageName === "string" ? body.packageName.trim() : "Paket Starter";
    const division =
      typeof body.division === "string" ? body.division.trim() : "Branding";
    const brief = typeof body.brief === "string" ? body.brief.trim() : "";
    const pic = typeof body.pic === "string" && body.pic.trim() ? body.pic.trim() : "Belum";
    const deadline =
      typeof body.deadline === "string" && body.deadline.trim()
        ? body.deadline.trim()
        : "Segera";

    if (!client || !whatsapp || !brief) {
      return NextResponse.json(
        { error: "Nama klien, nomor WhatsApp, dan ringkasan brief wajib diisi." },
        { status: 400 }
      );
    }

    const waDigits = whatsapp.replace(/\D/g, "");
    if (waDigits.length < 8) {
      return NextResponse.json(
        { error: "Nomor WhatsApp tidak valid (minimal 8 digit)." },
        { status: 400 }
      );
    }

    const project = await createProject({
      client,
      owner,
      city,
      category,
      whatsapp,
      packageName,
      division,
      brief,
      pic,
      deadline,
    });

    return NextResponse.json({ ok: true, project }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/projects]", err);
    return NextResponse.json(
      { error: "Gagal menyimpan proyek ke database MySQL." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const id = typeof body.id === "string" ? body.id.trim() : "";
    const status = body.status as ProjectItem["status"];

    if (!id || !VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: "ID proyek atau status tidak valid." },
        { status: 400 }
      );
    }

    const project = await updateProjectStatus(id, status);
    if (!project) {
      return NextResponse.json(
        { error: "Proyek tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, project }, { status: 200 });
  } catch (err) {
    console.error("[PATCH /api/projects]", err);
    return NextResponse.json(
      { error: "Gagal memperbarui status proyek di database MySQL." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    let id = searchParams.get("id")?.trim() ?? "";

    if (!id) {
      const body = await request.json().catch(() => null);
      if (body && typeof body.id === "string") {
        id = body.id.trim();
      }
    }

    if (!id) {
      return NextResponse.json(
        { error: "ID proyek wajib disertakan." },
        { status: 400 }
      );
    }

    const deleted = await deleteProject(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Proyek tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, id }, { status: 200 });
  } catch (err) {
    console.error("[DELETE /api/projects]", err);
    return NextResponse.json(
      { error: "Gagal menghapus proyek dari database MySQL." },
      { status: 500 }
    );
  }
}
