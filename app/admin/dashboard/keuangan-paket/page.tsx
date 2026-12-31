import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decodeSession, SESSION_COOKIE_NAME } from "@/app/lib/auth";
import { listInvoices, listPackages } from "@/app/lib/finance";
import type { InvoiceItem, PackageItem } from "@/app/lib/finance-utils";
import KeuanganPaketLayout from "./layouts/layout";
import Pricing from "./components/Pricing";
import InvoicesTable from "./components/InvoicesTable";

async function KeuanganPaketContent() {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const user = decodeSession(token);

    if (!user) {
        redirect("/admin/login");
    }

    let packages: PackageItem[] = [];
    let invoices: InvoiceItem[] = [];
    let dbError: string | null = null;
    try {
        [packages, invoices] = await Promise.all([listPackages(), listInvoices()]);
    } catch {
        dbError = "Gagal terhubung ke database MySQL (db_umkreativ). Pastikan server MySQL aktif dan database db_umkreativ sudah dibuat.";
    }

    return (
        <KeuanganPaketLayout user={user}>
            {dbError && (
                <div role="alert" className="brutal-card p-gutter-md rounded-lg border-2 border-ink bg-light-error-container text-light-on-error-container font-body text-body-sm">
                    {dbError}
                </div>
            )}
            <Pricing initialPackages={packages} />
            <InvoicesTable initialInvoices={invoices} />
        </KeuanganPaketLayout>
    );
}

export default function KeuanganPaketPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-light-surface-container-low p-gutter-xl font-body text-body-md text-light-on-surface-variant">
                    Memuat keuangan &amp; paket...
                </div>
            }
        >
            <KeuanganPaketContent />
        </Suspense>
    );
}
