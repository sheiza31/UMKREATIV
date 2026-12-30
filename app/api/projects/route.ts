import { NextResponse } from "next/server";
import {
  getDefaultValueForPackage,
  getProjectStore,
  type ProjectItem,
} from "@/app/lib/projects";

export type { ProjectItem };

export async function GET() {
  return NextResponse.json({ projects: getProjectStore() }, { status: 200 });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const client = typeof body.client === "string" ? body.client.trim() : "";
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

    if (!client || !brief) {
      return NextResponse.json(
        { error: "Nama klien dan ringkasan brief wajib diisi." },
        { status: 400 }
      );
    }

    const store = getProjectStore();
    const project: ProjectItem = {
      id: `prj-${Date.now()}`,
      code: `#UMK-${2412 + store.length}`,
      client,
      packageName,
      division,
      brief,
      pic,
      deadline,
      value: getDefaultValueForPackage(packageName),
      status: "brief",
    };

    store.unshift(project);

    return NextResponse.json({ ok: true, project }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Data proyek tidak valid." },
      { status: 400 }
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

    const store = getProjectStore();
    const index = store.findIndex((item) => item.id === id);
    if (index === -1) {
      return NextResponse.json(
        { error: "Proyek tidak ditemukan." },
        { status: 404 }
      );
    }

    store.splice(index, 1);

    return NextResponse.json({ ok: true, id }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menghapus proyek." },
      { status: 400 }
    );
  }
}
