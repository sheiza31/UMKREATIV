"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const DangerSection = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleResetSession = async () => {
        setLoading(true);
        try {
            await fetch("/api/auth/logout", { method: "POST" });
            router.push("/admin/login");
            router.refresh();
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-pink-tint flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-sm text-light-error" data-design-text-token="headline-sm">
                    Zona Berbahaya
                </h2>
                <p className="font-body text-body-sm text-light-on-surface" data-design-text-token="body-sm">
                    Keluarkan sesi aktif saat ini dan kembali ke halaman login.
                </p>
            </div>
            <button
                type="button"
                onClick={handleResetSession}
                disabled={loading}
                className="brutal-btn px-gutter-md py-2 rounded-md border-2 border-ink bg-light-error text-light-on-error font-label text-label-md disabled:opacity-60 cursor-pointer"
            >
                <span data-design-text-token="label-md">
                    {loading ? "Mengeluarkan..." : "Reset Sesi Tim"}
                </span>
            </button>
        </section>
    );
};

export default DangerSection;
