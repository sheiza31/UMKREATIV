"use client";

import { usePathname } from "next/navigation";
import { FormEvent, useState } from "react";

interface HeaderProps {
    title?: string;
    subtitle?: string;
}

const PAGE_HEADER_MAP: Record<string, { title: string; subtitle: string }> = {
    "/admin/dashboard": {
        title: "Ringkasan Studio",
        subtitle: "Rabu, 30 Des 2026 • Antrean harian terpantau aman",
    },
    "/admin/dashboard/anterean-proyek": {
        title: "Antrean Proyek",
        subtitle: "Pantau progres brief masuk, pengerjaan, hingga revisi selesai",
    },
    "/admin/dashboard/klien-umkm": {
        title: "Klien UMKM",
        subtitle: "Kelola kontak WhatsApp, kategori usaha, dan paket aktif klien",
    },
    "/admin/dashboard/jadwal-konten": {
        title: "Jadwal Konten",
        subtitle: "Atur kalender tayang TikTok, Instagram, dan marketplace klien UMKM",
    },
    "/admin/dashboard/keuangan-paket": {
        title: "Keuangan & Paket",
        subtitle: "Atur harga paket layanan aktif dan pantau status pembayaran invoice klien",
    },
};

const Header = ({ title, subtitle }: HeaderProps) => {
    const pathname = usePathname();
    const pageMeta = pathname.startsWith("/admin/dashboard/pengaturan/")
        ? {
              title: "Pengaturan Studio",
              subtitle: "Kelola identitas studio, notifikasi, dan akses tim",
          }
        : (PAGE_HEADER_MAP[pathname] ?? PAGE_HEADER_MAP["/admin/dashboard"]);
    const activeTitle = title ?? pageMeta.title;
    const activeSubtitle = subtitle ?? pageMeta.subtitle;

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [client, setClient] = useState("");
    const [whatsapp, setWhatsapp] = useState("");
    const [owner, setOwner] = useState("");
    const [city, setCity] = useState("");
    const [category, setCategory] = useState("Kuliner");
    const [packageName, setPackageName] = useState("Paket Starter");
    const [division, setDivision] = useState("Branding");
    const [pic, setPic] = useState("Nadia K.");
    const [deadline, setDeadline] = useState("5 Jan");
    const [brief, setBrief] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [toast, setToast] = useState<string | null>(null);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const res = await fetch("/api/projects", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    client,
                    whatsapp,
                    owner,
                    city,
                    category,
                    packageName,
                    division,
                    pic,
                    deadline,
                    brief,
                }),
            });

            const data = await res.json();
            if (!res.ok) {
                setError(data.error ?? "Gagal menambahkan proyek.");
                return;
            }

            window.dispatchEvent(
                new CustomEvent("umkreativ:project-added", { detail: data.project })
            );

            setClient("");
            setWhatsapp("");
            setOwner("");
            setCity("");
            setCategory("Kuliner");
            setBrief("");
            setIsModalOpen(false);
            setToast(`Proyek "${data.project.client}" berhasil ditambahkan!`);
            setTimeout(() => setToast(null), 3500);
        } catch {
            setError("Terjadi kesalahan jaringan. Coba lagi.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <header className="bg-light-surface border-b-2 border-ink px-gutter-xl py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
                <div className="flex flex-col">
                    <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                        {activeTitle}
                    </h1>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                        {activeSubtitle}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-md">
                    <div className="brutal-input flex items-center gap-gutter-sm px-gutter-md py-2 rounded-md border-2 border-ink bg-light-surface w-64">
                        <span className="material-symbols-outlined text-light-on-surface-variant text-headline-sm" aria-hidden="true">search</span>
                        <input id="project-search" type="search" placeholder="Cari klien atau kode..." className="w-full border-0 p-0 bg-transparent text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0" />
                    </div>
                    <button data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Notifikasi" className="brutal-btn inline-flex items-center justify-center w-10 h-10 rounded-full border-2 border-ink bg-brand-mint text-on-brand-mint">
                        <span className="material-symbols-outlined text-headline-sm">notifications</span>
                    </button>
                    <button
                        data-component-id="button-with-icon"
                        data-component-type="button"
                        data-component-variant="with-icon"
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="brutal-btn inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-md border-2 border-ink bg-brand-yellow text-on-brand-yellow font-label text-label-md cursor-pointer"
                    >
                        <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">add_circle</span>
                        <span data-design-text-token="label-md">Tambah Proyek</span>
                    </button>
                </div>
            </header>

            {toast && (
                <div role="status" className="fixed bottom-6 right-6 z-50 brutal-card px-gutter-lg py-3 rounded-md border-2 border-ink bg-success-container text-on-success-container font-label text-label-md flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">check_circle</span>
                    <span>{toast}</span>
                </div>
            )}

            {isModalOpen && (
                <div
                    className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-[2px] flex items-center justify-center p-gutter-md"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-tambah-proyek-title"
                >
                    <div className="brutal-card w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl border-2 border-ink bg-light-surface p-gutter-xl flex flex-col gap-gutter-lg">
                        <div className="flex items-start justify-between gap-gutter-md pb-gutter-sm border-b-2 border-ink">
                            <div className="flex flex-col gap-gutter-xs">
                                <span className="brutal-badge self-start px-2.5 py-0.5 rounded-full border-2 border-ink bg-brand-mint text-on-brand-mint font-label text-label-sm">
                                    PROYEK BARU
                                </span>
                                <h2 id="modal-tambah-proyek-title" className="font-headline text-headline-md text-light-on-surface">
                                    Tambah Proyek UMKM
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

                        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
                            {error && (
                                <div role="alert" className="p-gutter-sm rounded-md border-2 border-ink bg-light-error-container text-light-on-error-container font-body text-body-sm">
                                    {error}
                                </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Nama Brand / Klien UMKM</span>
                                    <input
                                        type="text"
                                        required
                                        value={client}
                                        onChange={(e) => setClient(e.target.value)}
                                        placeholder="Contoh: Kopi Sabang"
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                                    />
                                </label>

                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Nomor WhatsApp</span>
                                    <input
                                        type="tel"
                                        inputMode="tel"
                                        required
                                        value={whatsapp}
                                        onChange={(e) => setWhatsapp(e.target.value)}
                                        placeholder="0812-3456-7890"
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                                    />
                                </label>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Pemilik (Opsional)</span>
                                    <input
                                        type="text"
                                        value={owner}
                                        onChange={(e) => setOwner(e.target.value)}
                                        placeholder="Pak Hendra"
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                                    />
                                </label>

                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Kota (Opsional)</span>
                                    <input
                                        type="text"
                                        value={city}
                                        onChange={(e) => setCity(e.target.value)}
                                        placeholder="Bandung"
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                                    />
                                </label>

                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Kategori</span>
                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0"
                                    >
                                        <option value="Kuliner">Kuliner</option>
                                        <option value="Fashion">Fashion</option>
                                        <option value="Skincare">Skincare</option>
                                        <option value="Lainnya">Lainnya</option>
                                    </select>
                                </label>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Paket Layanan</span>
                                    <select
                                        value={packageName}
                                        onChange={(e) => setPackageName(e.target.value)}
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0"
                                    >
                                        <option value="Paket Starter">Paket Starter</option>
                                        <option value="Paket Tumbuh">Paket Tumbuh</option>
                                        <option value="Paket Juara">Paket Juara</option>
                                        <option value="Marketplace">Marketplace</option>
                                        <option value="Web Katalog">Web Katalog</option>
                                    </select>
                                </label>

                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Divisi</span>
                                    <select
                                        value={division}
                                        onChange={(e) => setDivision(e.target.value)}
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0"
                                    >
                                        <option value="Branding">Branding</option>
                                        <option value="Sosmed & Reels">Sosmed &amp; Reels</option>
                                        <option value="Kemasan & Web">Kemasan &amp; Web</option>
                                    </select>
                                </label>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">PIC / Desainer</span>
                                    <input
                                        type="text"
                                        value={pic}
                                        onChange={(e) => setPic(e.target.value)}
                                        placeholder="Contoh: Nadia K."
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                                    />
                                </label>

                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Target Deadline</span>
                                    <input
                                        type="text"
                                        value={deadline}
                                        onChange={(e) => setDeadline(e.target.value)}
                                        placeholder="Contoh: 8 Jan"
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                                    />
                                </label>
                            </div>

                            <label className="flex flex-col gap-gutter-xs w-full">
                                <span className="font-label text-label-md text-light-on-surface">Ringkasan Brief</span>
                                <textarea
                                    required
                                    rows={3}
                                    value={brief}
                                    onChange={(e) => setBrief(e.target.value)}
                                    placeholder="Jelaskan kebutuhan desain, warna, atau target konten klien..."
                                    className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0 resize-none"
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
                                    <span>{loading ? "Menyimpan..." : "Simpan Proyek"}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default Header;
