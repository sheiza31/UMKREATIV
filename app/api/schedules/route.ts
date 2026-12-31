import { NextResponse } from "next/server";
import {
  CHANNEL_STYLE_MAP,
  createSchedule,
  deleteSchedule,
  listSchedules,
  updateScheduleStatus,
  type ContentChannel,
  type ContentScheduleItem,
  type ScheduleStatus,
} from "@/app/lib/schedules";

export type { ContentChannel, ContentScheduleItem, ScheduleStatus };

const VALID_CHANNELS: ContentChannel[] = [
  "TikTok / Reels",
  "Instagram Feed",
  "Shopee / Tokped",
];

const VALID_STATUSES: ScheduleStatus[] = [
  "Siap Posting",
  "Butuh Caption",
  "Terjadwal",
  "Tayang",
];

export async function GET() {
  try {
    const schedules = await listSchedules();
    return NextResponse.json({ schedules }, { status: 200 });
  } catch (err) {
    console.error("[GET /api/schedules]", err);
    return NextResponse.json(
      { error: "Gagal mengambil jadwal konten dari database MySQL." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const day =
      typeof body.day === "string" && body.day.trim()
        ? body.day.trim().toUpperCase()
        : "SENIN";
    const date =
      typeof body.date === "string" && body.date.trim()
        ? body.date.trim()
        : "3 Jan";
    const time =
      typeof body.time === "string" && body.time.trim()
        ? body.time.trim()
        : "12:00 WIB";
    const channel: ContentChannel = VALID_CHANNELS.includes(body.channel)
      ? body.channel
      : "TikTok / Reels";
    const style = CHANNEL_STYLE_MAP[channel];
    const platformBadge =
      typeof body.platformBadge === "string" && body.platformBadge.trim()
        ? body.platformBadge.trim()
        : style.defaultBadge;
    const description =
      typeof body.description === "string" ? body.description.trim() : "";
    const pic =
      typeof body.pic === "string" && body.pic.trim()
        ? body.pic.trim()
        : "Tim Studio";
    const status: ScheduleStatus = VALID_STATUSES.includes(body.status)
      ? body.status
      : "Terjadwal";

    if (!title) {
      return NextResponse.json(
        { error: "Judul konten wajib diisi." },
        { status: 400 }
      );
    }

    const schedule = await createSchedule({
      day,
      date,
      time,
      channel,
      platformBadge,
      title,
      description: description || "Siap produksi sesuai brief klien",
      pic,
      status,
    });

    return NextResponse.json({ ok: true, schedule }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/schedules]", err);
    return NextResponse.json(
      { error: "Gagal menyimpan jadwal konten ke database MySQL." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const id = typeof body.id === "string" ? body.id.trim() : "";
    const status = body.status as ScheduleStatus;

    if (!id || !VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: "ID jadwal atau status tidak valid." },
        { status: 400 }
      );
    }

    const schedule = await updateScheduleStatus(id, status);
    if (!schedule) {
      return NextResponse.json(
        { error: "Jadwal konten tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, schedule }, { status: 200 });
  } catch (err) {
    console.error("[PATCH /api/schedules]", err);
    return NextResponse.json(
      { error: "Gagal memperbarui status jadwal di database MySQL." },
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
        { error: "ID jadwal wajib disertakan." },
        { status: 400 }
      );
    }

    const deleted = await deleteSchedule(id);
    if (!deleted) {
      return NextResponse.json(
        { error: "Jadwal konten tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, id }, { status: 200 });
  } catch (err) {
    console.error("[DELETE /api/schedules]", err);
    return NextResponse.json(
      { error: "Gagal menghapus jadwal konten dari database MySQL." },
      { status: 500 }
    );
  }
}
