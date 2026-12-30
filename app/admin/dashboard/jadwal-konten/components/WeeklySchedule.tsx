"use client";

import { FormEvent, useState } from "react";
import type {
    ContentChannel,
    ContentScheduleItem,
    ScheduleStatus,
} from "@/app/lib/schedules";
import WeekPlatform, { type ChannelFilter } from "./WeekPlatform";

interface WeeklyScheduleProps {
    initialSchedules: ContentScheduleItem[];
}

const STATUS_OPTIONS: ScheduleStatus[] = [
    "Siap Posting",
    "Butuh Caption",
    "Terjadwal",
    "Tayang",
];

const STATUS_BADGE_CLASS: Record<ScheduleStatus, string> = {
    "Siap Posting": "bg-success-container text-on-success-container",
    "Butuh Caption": "bg-brand-yellow text-on-brand-yellow",
    Terjadwal: "bg-brand-mint text-on-brand-mint",
    Tayang: "bg-brand-pink text-on-brand-pink",
};

const WeeklySchedule = ({ initialSchedules }: WeeklyScheduleProps) => {
    const [schedules, setSchedules] = useState<ContentScheduleItem[]>(initialSchedules);
    const [activeChannel, setActiveChannel] = useState<ChannelFilter>("Semua Kanal");
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [day, setDay] = useState("MINGGU");
    const [date, setDate] = useState("3 Jan");
    const [time, setTime] = useState("19:00 WIB");
    const [channel, setChannel] = useState<ContentChannel>("TikTok / Reels");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [pic, setPic] = useState("Nadia K.");
    const [status, setStatus] = useState<ScheduleStatus>("Terjadwal");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const counts: Record<string, number> = {};
    for (const item of schedules) {
        counts[item.channel] = (counts[item.channel] ?? 0) + 1;
    }

    const filteredSchedules =
        activeChannel === "Semua Kanal"
            ? schedules
            : schedules.filter((item) => item.channel === activeChannel);

    const handleStatusChange = async (id: string, nextStatus: ScheduleStatus) => {
        setUpdatingId(id);
        try {
            const res = await fetch("/api/schedules", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, status: nextStatus }),
            });
            if (res.ok) {
                const data = await res.json();
                setSchedules((prev) =>
                    prev.map((item) =>
                        item.id === id ? (data.schedule ?? { ...item, status: nextStatus }) : item
                    )
                );
            }
        } finally {
            setUpdatingId(null);
        }
    };

    const handleDelete = async (id: string) => {
        setDeletingId(id);
        try {
            const res = await fetch(`/api/schedules?id=${encodeURIComponent(id)}`, {
                method: "DELETE",
            });
            if (res.ok) {
                setSchedules((prev) => prev.filter((item) => item.id !== id));
            }
        } finally {
            setDeletingId(null);
        }
    };

    const handleAddSchedule = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const res = await fetch("/api/schedules", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    day,
                    date,
                    time,
                    channel,
                    title,
                    description,
                    pic,
                    status,
                }),
            });

            const data = await res.json();
            if (!res.ok) {
                setError(data.error ?? "Gagal menambahkan jadwal konten.");
                return;
            }

            setSchedules((prev) => [data.schedule, ...prev]);
            setTitle("");
            setDescription("");
            setIsModalOpen(false);
        } catch {
            setError("Terjadi kesalahan jaringan. Coba lagi.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-gutter-lg">
            <WeekPlatform
                activeChannel={activeChannel}
                onSelectChannel={setActiveChannel}
                counts={counts}
                totalCount={schedules.length}
                onOpenAddModal={() => setIsModalOpen(true)}
            />

            <section aria-label="Jadwal Tayang Mingguan" className="flex flex-col gap-gutter-md">
                {filteredSchedules.length === 0 ? (
                    <div className="brutal-card p-gutter-xl rounded-lg border-2 border-ink bg-light-surface text-center">
                        <p className="font-body text-body-md text-light-on-surface-variant">
                            Belum ada jadwal konten di kanal ini.
                        </p>
                    </div>
                ) : (
                    filteredSchedules.map((item) => (
                        <article
                            key={item.id}
                            className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-light-surface flex flex-wrap items-center justify-between gap-gutter-md"
                        >
                            <div className="flex items-center gap-gutter-lg min-w-0">
                                <div className={`brutal-badge px-gutter-md py-2 rounded-md border-2 border-ink ${item.dateBg} text-center min-w-[84px] shrink-0`}>
                                    <p className="font-label text-label-sm" data-design-text-token="label-sm">{item.day}</p>
                                    <p className="font-headline text-headline-sm tabular-nums" data-design-text-token="headline-sm">{item.date}</p>
                                </div>
                                <div className="flex flex-col gap-gutter-xs min-w-0">
                                    <div className="flex flex-wrap items-center gap-gutter-sm">
                                        <span className={`brutal-badge px-2.5 py-0.5 rounded-full border-2 border-ink ${item.badgeBg} font-label text-label-sm`} data-design-text-token="label-sm">
                                            {item.platformBadge}
                                        </span>
                                        <span className="font-mono text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                                            {item.time}
                                        </span>
                                    </div>
                                    <h2 className="font-headline text-headline-sm" data-design-text-token="headline-sm">
                                        {item.title}
                                    </h2>
                                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                                        {item.description} • PIC: {item.pic}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-gutter-sm">
                                <select
                                    value={item.status}
                                    disabled={updatingId === item.id}
                                    onChange={(e) =>
                                        handleStatusChange(item.id, e.target.value as ScheduleStatus)
                                    }
                                    aria-label={`Ubah status jadwal ${item.title}`}
                                    className={`brutal-badge px-3 py-1.5 rounded-full border-2 border-ink ${STATUS_BADGE_CLASS[item.status]} font-label text-label-sm focus:outline-none focus:ring-0 disabled:opacity-60 cursor-pointer`}
                                >
                                    {STATUS_OPTIONS.map((opt) => (
                                        <option
                                            key={opt}
                                            value={opt}
                                            className="bg-light-surface text-light-on-surface"
                                        >
                                            {opt}
                                        </option>
                                    ))}
                                </select>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(item.id)}
                                    disabled={deletingId === item.id}
                                    aria-label={`Hapus jadwal ${item.title}`}
                                    title="Hapus jadwal"
                                    className="inline-flex items-center justify-center w-8 h-8 rounded-md border-2 border-ink bg-light-surface hover:bg-pink-tint text-light-on-surface disabled:opacity-50 cursor-pointer"
                                >
                                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">delete</span>
                                </button>
                            </div>
                        </article>
                    ))
                )}
            </section>

            {isModalOpen && (
                <div
                    className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-[2px] flex items-center justify-center p-gutter-md"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-tambah-jadwal-title"
                >
                    <div className="brutal-card w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl border-2 border-ink bg-light-surface p-gutter-xl flex flex-col gap-gutter-lg">
                        <div className="flex items-start justify-between gap-gutter-md pb-gutter-sm border-b-2 border-ink">
                            <div className="flex flex-col gap-gutter-xs">
                                <span className="brutal-badge self-start px-2.5 py-0.5 rounded-full border-2 border-ink bg-brand-yellow font-label text-label-sm">
                                    KONTEN BARU
                                </span>
                                <h2 id="modal-tambah-jadwal-title" className="font-headline text-headline-md text-light-on-surface">
                                    Tambah Jadwal Konten
                                </h2>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(false)}
                                aria-label="Tutup modal"
                                className="inline-flex items-center justify-center w-9 h-9 rounded-md border-2 border-ink bg-light-surface hover:bg-pink-tint text-light-on-surface cursor-pointer"
                            >
                                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">close</span>
                            </button>
                        </div>

                        <form onSubmit={handleAddSchedule} className="flex flex-col gap-gutter-md">
                            {error && (
                                <div role="alert" className="p-gutter-sm rounded-md border-2 border-ink bg-light-error-container text-light-on-error-container font-body text-body-sm">
                                    {error}
                                </div>
                            )}

                            <label className="flex flex-col gap-gutter-xs w-full">
                                <span className="font-label text-label-md text-light-on-surface">Judul Konten</span>
                                <input
                                    type="text"
                                    required
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="Contoh: Kopi Sabang — Reels Behind The Scenes"
                                    className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0"
                                />
                            </label>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Hari</span>
                                    <input
                                        type="text"
                                        value={day}
                                        onChange={(e) => setDay(e.target.value)}
                                        placeholder="SENIN"
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0"
                                    />
                                </label>
                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Tanggal</span>
                                    <input
                                        type="text"
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        placeholder="3 Jan"
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0"
                                    />
                                </label>
                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Jam Tayang</span>
                                    <input
                                        type="text"
                                        value={time}
                                        onChange={(e) => setTime(e.target.value)}
                                        placeholder="18:30 WIB"
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0"
                                    />
                                </label>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Kanal</span>
                                    <select
                                        value={channel}
                                        onChange={(e) => setChannel(e.target.value as ContentChannel)}
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0"
                                    >
                                        <option value="TikTok / Reels">TikTok / Reels</option>
                                        <option value="Instagram Feed">Instagram Feed</option>
                                        <option value="Shopee / Tokped">Shopee / Tokped</option>
                                    </select>
                                </label>
                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Status</span>
                                    <select
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value as ScheduleStatus)}
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0"
                                    >
                                        {STATUS_OPTIONS.map((opt) => (
                                            <option key={opt} value={opt}>{opt}</option>
                                        ))}
                                    </select>
                                </label>
                            </div>

                            <label className="flex flex-col gap-gutter-xs w-full">
                                <span className="font-label text-label-md text-light-on-surface">PIC / Kreator</span>
                                <input
                                    type="text"
                                    value={pic}
                                    onChange={(e) => setPic(e.target.value)}
                                    placeholder="Contoh: Bima S."
                                    className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0"
                                />
                            </label>

                            <label className="flex flex-col gap-gutter-xs w-full">
                                <span className="font-label text-label-md text-light-on-surface">Catatan / Hook</span>
                                <textarea
                                    rows={2}
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Hook opening, jumlah slide, atau catatan produksi..."
                                    className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0 resize-none"
                                />
                            </label>

                            <div className="flex items-center justify-end gap-gutter-sm pt-gutter-sm">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="brutal-btn px-gutter-lg py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-label text-label-md cursor-pointer"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="brutal-btn inline-flex items-center gap-gutter-sm px-gutter-lg py-2.5 rounded-md border-2 border-ink bg-brand-yellow text-on-brand-yellow font-label text-label-md disabled:opacity-60 cursor-pointer"
                                >
                                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">save</span>
                                    <span>{loading ? "Menyimpan..." : "Simpan Jadwal"}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WeeklySchedule;
