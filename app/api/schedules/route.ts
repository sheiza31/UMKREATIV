import { NextResponse } from "next/server";
import {
  CHANNEL_STYLE_MAP,
  getScheduleStore,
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
  return NextResponse.json({ schedules: getScheduleStore() }, { status: 200 });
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

    const schedule: ContentScheduleItem = {
      id: `sch-${Date.now()}`,
      day,
      date,
      time,
      channel,
      platformBadge,
      title,
      description: description || "Siap produksi sesuai brief klien",
      pic,
      status,
      dateBg: style.dateBg,
      badgeBg: style.badgeBg,
    };

    getScheduleStore().unshift(schedule);

    return NextResponse.json({ ok: true, schedule }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Data jadwal tidak valid." },
      { status: 400 }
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

    const store = getScheduleStore();
    const schedule = store.find((item) => item.id === id);
    if (!schedule) {
      return NextResponse.json(
        { error: "Jadwal konten tidak ditemukan." },
        { status: 404 }
      );
    }

    schedule.status = status;

    return NextResponse.json({ ok: true, schedule }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui status jadwal." },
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
        { error: "ID jadwal wajib disertakan." },
        { status: 400 }
      );
    }

    const store = getScheduleStore();
    const index = store.findIndex((item) => item.id === id);
    if (index === -1) {
      return NextResponse.json(
        { error: "Jadwal konten tidak ditemukan." },
        { status: 404 }
      );
    }

    store.splice(index, 1);

    return NextResponse.json({ ok: true, id }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menghapus jadwal konten." },
      { status: 400 }
    );
  }
}
