"use client";

import { FormEvent, useState } from "react";
import type { StudioSettings } from "@/app/lib/user-utils";

interface StudioIdentityProps {
    initialSettings: StudioSettings;
}

const StudioIdentity = ({ initialSettings }: StudioIdentityProps) => {
    const [studioName, setStudioName] = useState(initialSettings.studioName);
    const [whatsappCs, setWhatsappCs] = useState(initialSettings.whatsappCs);
    const [branches, setBranches] = useState(initialSettings.branches);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSaving(true);
        setMessage(null);
        setError(null);

        try {
            const res = await fetch("/api/settings", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ studioName, whatsappCs, branches }),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error ?? "Gagal menyimpan perubahan.");
                return;
            }
            setMessage("Identitas studio berhasil disimpan.");
            setTimeout(() => setMessage(null), 3000);
        } catch {
            setError("Terjadi kesalahan jaringan. Coba lagi.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-light-surface flex flex-col gap-gutter-md"
        >
            <h2 className="font-headline text-headline-sm" data-design-text-token="headline-sm">
                Identitas &amp; Kontak Studio
            </h2>

            {error && (
                <div role="alert" className="p-gutter-sm rounded-md border-2 border-ink bg-light-error-container text-light-on-error-container font-body text-body-sm">
                    {error}
                </div>
            )}
            {message && (
                <div role="status" className="p-gutter-sm rounded-md border-2 border-ink bg-success-container text-on-success-container font-label text-label-sm">
                    {message}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md" data-design-text-token="label-md">Nama Studio</span>
                    <input
                        type="text"
                        required
                        value={studioName}
                        onChange={(e) => setStudioName(e.target.value)}
                        className="brutal-input px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface font-body text-body-md focus:outline-none focus:ring-0"
                    />
                </label>
                <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md" data-design-text-token="label-md">Nomor WhatsApp CS</span>
                    <input
                        type="tel"
                        required
                        value={whatsappCs}
                        onChange={(e) => setWhatsappCs(e.target.value)}
                        className="brutal-input px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface font-mono text-mono-md focus:outline-none focus:ring-0"
                    />
                </label>
            </div>
            <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md" data-design-text-token="label-md">Cabang Operasional</span>
                <input
                    type="text"
                    required
                    value={branches}
                    onChange={(e) => setBranches(e.target.value)}
                    className="brutal-input px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface font-body text-body-md focus:outline-none focus:ring-0"
                />
            </label>
            <div className="flex justify-end">
                <button
                    type="submit"
                    disabled={saving}
                    className="brutal-btn px-gutter-lg py-2.5 rounded-md border-2 border-ink bg-brand-yellow font-label text-label-md disabled:opacity-60 cursor-pointer"
                >
                    <span data-design-text-token="label-md">
                        {saving ? "Menyimpan..." : "Simpan Perubahan"}
                    </span>
                </button>
            </div>
        </form>
    );
};

export default StudioIdentity;
