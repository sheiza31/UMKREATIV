"use client";

import { useState } from "react";
import type { StudioSettings } from "@/app/lib/user-utils";

interface WorkFlowProps {
    initialSettings: StudioSettings;
}

const WorkFlow = ({ initialSettings }: WorkFlowProps) => {
    const [notifyRevisionWa, setNotifyRevisionWa] = useState(initialSettings.notifyRevisionWa);
    const [notifyDeadlineH1, setNotifyDeadlineH1] = useState(initialSettings.notifyDeadlineH1);
    const [saving, setSaving] = useState(false);

    const updateToggle = async (
        field: "notifyRevisionWa" | "notifyDeadlineH1",
        nextValue: boolean
    ) => {
        if (field === "notifyRevisionWa") setNotifyRevisionWa(nextValue);
        if (field === "notifyDeadlineH1") setNotifyDeadlineH1(nextValue);

        setSaving(true);
        try {
            await fetch("/api/settings", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ [field]: nextValue }),
            });
        } finally {
            setSaving(false);
        }
    };

    return (
        <section className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-light-surface flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-sm" data-design-text-token="headline-sm">
                    Notifikasi &amp; Otomasi
                </h2>
                {saving && (
                    <span className="font-mono text-label-sm text-light-on-surface-variant">
                        Menyimpan...
                    </span>
                )}
            </div>
            <div className="divide-y-2 divide-light-outline-variant">
                <label className="py-gutter-sm flex items-center justify-between gap-gutter-md cursor-pointer">
                    <div className="flex flex-col">
                        <span className="font-label text-label-md" data-design-text-token="label-md">
                            Notifikasi WhatsApp Revisi Masuk
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                            Kirim pesan instan ke PIC saat klien mengirim catatan revisi
                        </span>
                    </div>
                    <input
                        type="checkbox"
                        checked={notifyRevisionWa}
                        onChange={(e) => updateToggle("notifyRevisionWa", e.target.checked)}
                        className="w-5 h-5 rounded-sm border-2 border-ink text-ink focus:ring-0 cursor-pointer"
                    />
                </label>
                <label className="py-gutter-sm flex items-center justify-between gap-gutter-md cursor-pointer">
                    <div className="flex flex-col">
                        <span className="font-label text-label-md" data-design-text-token="label-md">
                            Pengingat Deadline H-1
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                            Tandai proyek kuning otomatis 24 jam sebelum tenggat waktu
                        </span>
                    </div>
                    <input
                        type="checkbox"
                        checked={notifyDeadlineH1}
                        onChange={(e) => updateToggle("notifyDeadlineH1", e.target.checked)}
                        className="w-5 h-5 rounded-sm border-2 border-ink text-ink focus:ring-0 cursor-pointer"
                    />
                </label>
            </div>
        </section>
    );
};

export default WorkFlow;
