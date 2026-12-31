"use client";

import { FormEvent, useState } from "react";
import {
    formatRupiah,
    type InvoiceItem,
    type InvoiceStatus,
} from "@/app/lib/finance-utils";

interface InvoicesTableProps {
    initialInvoices: InvoiceItem[];
}

type StatusFilter = "Semua" | InvoiceStatus;

const STATUS_OPTIONS: InvoiceStatus[] = ["Lunas", "DP 50%", "Belum Bayar"];

const STATUS_BADGE_CLASS: Record<InvoiceStatus, string> = {
    Lunas: "bg-success-container text-on-success-container",
    "DP 50%": "bg-brand-yellow text-on-brand-yellow",
    "Belum Bayar": "bg-brand-pink text-on-brand-pink",
};

const InvoicesTable = ({ initialInvoices }: InvoicesTableProps) => {
    const [invoices, setInvoices] = useState<InvoiceItem[]>(initialInvoices);
    const [activeFilter, setActiveFilter] = useState<StatusFilter>("Semua");
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [client, setClient] = useState("");
    const [packageName, setPackageName] = useState("Paket Starter");
    const [amount, setAmount] = useState("199000");
    const [status, setStatus] = useState<InvoiceStatus>("Belum Bayar");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const totalPaid = invoices
        .filter((inv) => inv.status === "Lunas")
        .reduce((sum, inv) => sum + inv.amount, 0);
    const totalDp = invoices
        .filter((inv) => inv.status === "DP 50%")
        .reduce((sum, inv) => sum + inv.amount, 0);
    const totalUnpaid = invoices
        .filter((inv) => inv.status === "Belum Bayar")
        .reduce((sum, inv) => sum + inv.amount, 0);

    const filteredInvoices =
        activeFilter === "Semua"
            ? invoices
            : invoices.filter((inv) => inv.status === activeFilter);

    const handleStatusChange = async (id: string, nextStatus: InvoiceStatus) => {
        setUpdatingId(id);
        try {
            const res = await fetch("/api/invoices", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, status: nextStatus }),
            });
            if (res.ok) {
                const data = await res.json();
                setInvoices((prev) =>
                    prev.map((inv) =>
                        inv.id === id ? (data.invoice ?? { ...inv, status: nextStatus }) : inv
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
            const res = await fetch(`/api/invoices?id=${encodeURIComponent(id)}`, {
                method: "DELETE",
            });
            if (res.ok) {
                setInvoices((prev) => prev.filter((inv) => inv.id !== id));
            }
        } finally {
            setDeletingId(null);
        }
    };

    const handleAddInvoice = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const res = await fetch("/api/invoices", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    client,
                    packageName,
                    status,
                    amount: Number(amount),
                }),
            });
            const data = await res.json();
            if (!res.ok) {
                setError(data.error ?? "Gagal menambahkan invoice.");
                return;
            }

            setInvoices((prev) => [data.invoice, ...prev]);
            setClient("");
            setAmount("199000");
            setIsModalOpen(false);
        } catch {
            setError("Terjadi kesalahan jaringan. Coba lagi.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <section aria-label="Riwayat Tagihan Klien" className="flex flex-col gap-gutter-md">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                    <div className="brutal-badge p-gutter-md rounded-lg border-2 border-ink bg-success-container text-on-success-container flex flex-col">
                        <span className="font-label text-label-sm">TOTAL LUNAS</span>
                        <span className="font-headline text-headline-md tabular-nums">{formatRupiah(totalPaid)}</span>
                    </div>
                    <div className="brutal-badge p-gutter-md rounded-lg border-2 border-ink bg-yellow-tint text-on-yellow-tint flex flex-col">
                        <span className="font-label text-label-sm">DP 50%</span>
                        <span className="font-headline text-headline-md tabular-nums">{formatRupiah(totalDp)}</span>
                    </div>
                    <div className="brutal-badge p-gutter-md rounded-lg border-2 border-ink bg-pink-tint text-on-pink-tint flex flex-col">
                        <span className="font-label text-label-sm">BELUM BAYAR</span>
                        <span className="font-headline text-headline-md tabular-nums">{formatRupiah(totalUnpaid)}</span>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                    <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                        Invoice Terbaru
                    </h2>
                    <div className="flex flex-wrap items-center gap-gutter-sm">
                        {(["Semua", ...STATUS_OPTIONS] as StatusFilter[]).map((option) => {
                            const isActive = activeFilter === option;
                            return (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => setActiveFilter(option)}
                                    className={`px-3 py-1 rounded-full border-2 border-ink font-label text-label-sm cursor-pointer ${
                                        isActive
                                            ? "brutal-badge bg-brand-yellow text-on-brand-yellow"
                                            : "bg-light-surface text-light-on-surface hover:bg-mint-tint"
                                    }`}
                                >
                                    {option}
                                </button>
                            );
                        })}
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(true)}
                            className="brutal-btn inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-md border-2 border-ink bg-brand-mint text-on-brand-mint font-label text-label-sm cursor-pointer"
                        >
                            <span className="material-symbols-outlined text-body-md" aria-hidden="true">add</span>
                            <span>Tambah Invoice</span>
                        </button>
                    </div>
                </div>

                <div data-component-id="table-standard" data-component-type="table" data-component-variant="standard" className="brutal-card w-full overflow-x-auto rounded-lg border-2 border-ink bg-light-surface">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-light-surface-container-low border-b-2 border-ink">
                            <tr>
                                <th scope="col" className="px-gutter-lg py-3.5 font-label text-label-md"><span data-design-text-token="label-md">No. Invoice</span></th>
                                <th scope="col" className="px-gutter-lg py-3.5 font-label text-label-md"><span data-design-text-token="label-md">Klien UMKM</span></th>
                                <th scope="col" className="px-gutter-lg py-3.5 font-label text-label-md"><span data-design-text-token="label-md">Status Bayar</span></th>
                                <th scope="col" className="px-gutter-lg py-3.5 font-label text-label-md text-right"><span data-design-text-token="label-md">Nominal</span></th>
                                <th scope="col" className="px-gutter-lg py-3.5 font-label text-label-md text-right"><span data-design-text-token="label-md">Aksi</span></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y-2 divide-light-outline-variant">
                            {filteredInvoices.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-gutter-lg py-8 text-center font-body text-body-md text-light-on-surface-variant">
                                        Belum ada invoice dengan status ini.
                                    </td>
                                </tr>
                            ) : (
                                filteredInvoices.map((inv) => (
                                    <tr key={inv.id} className="hover:bg-yellow-tint transition-colors duration-state-change">
                                        <td className="px-gutter-lg py-4 font-mono text-mono-md">
                                            <span data-design-text-token="mono-md">{inv.invoiceNo}</span>
                                        </td>
                                        <td className="px-gutter-lg py-4 font-body text-body-md">
                                            <span data-design-text-token="body-md">{inv.client} — {inv.packageName}</span>
                                        </td>
                                        <td className="px-gutter-lg py-4">
                                            <select
                                                value={inv.status}
                                                disabled={updatingId === inv.id}
                                                onChange={(e) =>
                                                    handleStatusChange(inv.id, e.target.value as InvoiceStatus)
                                                }
                                                aria-label={`Ubah status bayar ${inv.invoiceNo}`}
                                                className={`brutal-badge px-3 py-1 rounded-full border-2 border-ink ${STATUS_BADGE_CLASS[inv.status]} font-label text-label-sm focus:outline-none focus:ring-0 disabled:opacity-60 cursor-pointer`}
                                            >
                                                {STATUS_OPTIONS.map((opt) => (
                                                    <option key={opt} value={opt} className="bg-light-surface text-light-on-surface">
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="px-gutter-lg py-4 font-mono text-mono-md text-right tabular-nums">
                                            <span data-design-text-token="mono-md">{formatRupiah(inv.amount)}</span>
                                        </td>
                                        <td className="px-gutter-lg py-4 text-right">
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(inv.id)}
                                                disabled={deletingId === inv.id}
                                                aria-label={`Hapus invoice ${inv.invoiceNo}`}
                                                title="Hapus invoice"
                                                className="inline-flex items-center justify-center w-8 h-8 rounded-md border-2 border-ink bg-light-surface hover:bg-pink-tint text-light-on-surface disabled:opacity-50 cursor-pointer"
                                            >
                                                <span className="material-symbols-outlined text-body-md" aria-hidden="true">delete</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {isModalOpen && (
                <div
                    className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-[2px] flex items-center justify-center p-gutter-md"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-tambah-invoice-title"
                >
                    <div className="brutal-card w-full max-w-md rounded-xl border-2 border-ink bg-light-surface p-gutter-xl flex flex-col gap-gutter-lg">
                        <div className="flex items-start justify-between gap-gutter-md pb-gutter-sm border-b-2 border-ink">
                            <div className="flex flex-col gap-gutter-xs">
                                <span className="brutal-badge self-start px-2.5 py-0.5 rounded-full border-2 border-ink bg-brand-mint font-label text-label-sm">
                                    INVOICE BARU
                                </span>
                                <h3 id="modal-tambah-invoice-title" className="font-headline text-headline-md text-light-on-surface">
                                    Tambah Invoice Klien
                                </h3>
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

                        <form onSubmit={handleAddInvoice} className="flex flex-col gap-gutter-md">
                            {error && (
                                <div role="alert" className="p-gutter-sm rounded-md border-2 border-ink bg-light-error-container text-light-on-error-container font-body text-body-sm">
                                    {error}
                                </div>
                            )}

                            <label className="flex flex-col gap-gutter-xs w-full">
                                <span className="font-label text-label-md text-light-on-surface">Nama Klien UMKM</span>
                                <input
                                    type="text"
                                    required
                                    value={client}
                                    onChange={(e) => setClient(e.target.value)}
                                    placeholder="Contoh: Kopi Sabang"
                                    className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0"
                                />
                            </label>

                            <label className="flex flex-col gap-gutter-xs w-full">
                                <span className="font-label text-label-md text-light-on-surface">Paket / Layanan</span>
                                <input
                                    type="text"
                                    required
                                    value={packageName}
                                    onChange={(e) => setPackageName(e.target.value)}
                                    placeholder="Contoh: Paket Juara"
                                    className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0"
                                />
                            </label>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Nominal (Rp)</span>
                                    <input
                                        type="number"
                                        min={1000}
                                        step={1000}
                                        required
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-mono text-body-md focus:outline-none focus:ring-0"
                                    />
                                </label>
                                <label className="flex flex-col gap-gutter-xs w-full">
                                    <span className="font-label text-label-md text-light-on-surface">Status Bayar</span>
                                    <select
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value as InvoiceStatus)}
                                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0"
                                    >
                                        {STATUS_OPTIONS.map((opt) => (
                                            <option key={opt} value={opt}>{opt}</option>
                                        ))}
                                    </select>
                                </label>
                            </div>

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
                                    <span>{loading ? "Menyimpan..." : "Simpan Invoice"}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default InvoicesTable;
