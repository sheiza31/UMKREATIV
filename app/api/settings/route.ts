import { NextResponse } from "next/server";
import {
  getStudioSettings,
  listTeamMembers,
  updateStudioSettings,
} from "@/app/lib/settings";

export async function GET() {
  try {
    const [settings, team] = await Promise.all([
      getStudioSettings(),
      listTeamMembers(),
    ]);
    return NextResponse.json({ settings, team }, { status: 200 });
  } catch (err) {
    console.error("[GET /api/settings]", err);
    return NextResponse.json(
      { error: "Gagal mengambil pengaturan dari database MySQL." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const patch: {
      studioName?: string;
      whatsappCs?: string;
      branches?: string;
      notifyRevisionWa?: boolean;
      notifyDeadlineH1?: boolean;
    } = {};

    if (typeof body.studioName === "string" && body.studioName.trim()) {
      patch.studioName = body.studioName.trim();
    }
    if (typeof body.whatsappCs === "string" && body.whatsappCs.trim()) {
      patch.whatsappCs = body.whatsappCs.trim();
    }
    if (typeof body.branches === "string" && body.branches.trim()) {
      patch.branches = body.branches.trim();
    }
    if (typeof body.notifyRevisionWa === "boolean") {
      patch.notifyRevisionWa = body.notifyRevisionWa;
    }
    if (typeof body.notifyDeadlineH1 === "boolean") {
      patch.notifyDeadlineH1 = body.notifyDeadlineH1;
    }

    const settings = await updateStudioSettings(patch);
    return NextResponse.json({ ok: true, settings }, { status: 200 });
  } catch (err) {
    console.error("[PATCH /api/settings]", err);
    return NextResponse.json(
      { error: "Gagal menyimpan pengaturan ke database MySQL." },
      { status: 500 }
    );
  }
}
