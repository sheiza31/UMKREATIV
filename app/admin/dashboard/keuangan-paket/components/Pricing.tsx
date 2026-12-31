"use client";

import { FormEvent, useState } from "react";
import { formatRupiah, type PackageItem } from "@/app/lib/finance-utils";

interface PricingProps {
    initialPackages: PackageItem[];
}

const Pricing = ({ initialPackages }: PricingProps) => {
    const [packages, setPackages] = useState<PackageItem[]>(initialPackages);
    const [editingPkg, setEditingPkg] = useState<PackageItem | null>(null);
    const [priceInput, setPriceInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const openEditModal = (pkg: PackageItem) => {
        setEditingPkg(pkg);
        setPriceInput(String(pkg.price));
        setError(null);
    };

    const handleSavePrice = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!editingPkg) return;

        const parsedPrice = Number(priceInput.replace(/\D/g, ""));
        if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
            setError("Masukkan nominal harga yang valid.");
            return;
        }

        setLoading(true);
        setError(null);
        try {
            const res = await fetch("/api/packages", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: editingPkg.id, price: parsedPrice }),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error ?? "Gagal mengubah harga paket.");
                return;
            }

            setPackages((prev) =>
                prev.map((item) =>
                    item.id === editingPkg.id ? (data.package ?? { ...item, price: parsedPrice }) : item
                )
            );
            setEditingPkg(null);
        } catch {
            setError("Terjadi kesalahan jaringan. Coba lagi.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <section aria-label="Katalog Paket Layanan" className="flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                    Paket Layanan Aktif
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
                    {packages.map((pkg) => (
                        <article
                            key={pkg.id}
                            className={`brutal-card h-full p-gutter-lg rounded-lg border-2 border-ink ${pkg.cardBg} flex flex-col justify-between gap-gutter-md`}
                        >
                            <div className="flex flex-col gap-gutter-sm">
                                <div className="flex items-center justify-between gap-gutter-sm">
                                    <span
                                        className={`font-label text-label-md ${pkg.featured ? "text-light-on-surface" : "text-light-on-surface-variant"}`}
                                        data-design-text-token="label-md"
                                    >
                                        {pkg.name.toUpperCase()}
                                    </span>
                                    {pkg.featured && (
                                        <span className="brutal-badge px-2.5 py-0.5 rounded-full border-2 border-ink bg-brand-pink font-label text-label-sm" data-design-text-token="label-sm">
                                            PALING LARIS
                                        </span>
                                    )}
                                </div>
                                <p className="font-headline text-headline-lg tabular-nums" data-design-text-token="headline-lg">
                                    {formatRupiah(pkg.price)}
                                </p>
                                <p
                                    className={`font-body text-body-sm ${pkg.featured ? "text-light-on-surface" : "text-light-on-surface-variant"}`}
                                    data-design-text-token="body-sm"
                                >
                                    {pkg.description}
                                </p>
                            </div>
                            <div className={`pt-gutter-sm border-t-2 ${pkg.featured ? "border-ink" : "border-light-outline-variant"} flex items-center justify-between`}>
                                <span
                                    className={`font-mono text-body-sm ${pkg.featured ? "text-light-on-surface" : "text-light-on-surface-variant"}`}
                                    data-design-text-token="body-sm"
                                >
                                    {pkg.ordersThisMonth} order bln ini
                                </span>
                                <button
                                    type="button"
                                    onClick={() => openEditModal(pkg)}
                                    className={`brutal-btn px-3 py-1.5 rounded-md border-2 border-ink ${pkg.featured ? "bg-brand-yellow" : "bg-light-surface"} font-label text-label-sm cursor-pointer`}
                                >
                                    <span data-design-text-token="label-sm">Ubah Harga</span>
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {editingPkg && (
                <div
                    className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-[2px] flex items-center justify-center p-gutter-md"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-ubah-harga-title"
                >
                    <div className="brutal-card w-full max-w-md rounded-xl border-2 border-ink bg-light-surface p-gutter-xl flex flex-col gap-gutter-lg">
                        <div className="flex items-start justify-between gap-gutter-md pb-gutter-sm border-b-2 border-ink">
                            <div className="flex flex-col gap-gutter-xs">
                                <span className="brutal-badge self-start px-2.5 py-0.5 rounded-full border-2 border-ink bg-brand-yellow font-label text-label-sm">
                                    UPDATE HARGA
                                </span>
                                <h3 id="modal-ubah-harga-title" className="font-headline text-headline-md text-light-on-surface">
                                    {editingPkg.name}
                                </h3>
                            </div>
                            <button
                                type="button"
                                onClick={() => setEditingPkg(null)}
                                aria-label="Tutup modal"
                                className="inline-flex items-center justify-center w-9 h-9 rounded-md border-2 border-ink bg-light-surface hover:bg-pink-tint text-light-on-surface cursor-pointer"
                            >
                                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">close</span>
                            </button>
                        </div>

                        <form onSubmit={handleSavePrice} className="flex flex-col gap-gutter-md">
                            {error && (
                                <div role="alert" className="p-gutter-sm rounded-md border-2 border-ink bg-light-error-container text-light-on-error-container font-body text-body-sm">
                                    {error}
                                </div>
                            )}

                            <label className="flex flex-col gap-gutter-xs w-full">
                                <span className="font-label text-label-md text-light-on-surface">Harga Baru (Rupiah)</span>
                                <input
                                    type="number"
                                    min={1000}
                                    step={1000}
                                    required
                                    value={priceInput}
                                    onChange={(e) => setPriceInput(e.target.value)}
                                    placeholder="250000"
                                    className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-mono text-body-md focus:outline-none focus:ring-0"
                                />
                            </label>

                            <div className="flex items-center justify-end gap-gutter-sm pt-gutter-sm">
                                <button
                                    type="button"
                                    onClick={() => setEditingPkg(null)}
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
                                    <span>{loading ? "Menyimpan..." : "Simpan Harga"}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default Pricing;
