import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decodeSession, SESSION_COOKIE_NAME } from "@/app/lib/auth";
import { listProjects, type ProjectItem } from "@/app/lib/projects";
import DashboardLayout from "./layouts/layout";
import KpiMetric from "./components/KpiMetric";
import WorkSpace from "./components/WorkSpace";

async function DashboardContent() {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const user = decodeSession(token);

    if (!user) {
        redirect("/admin/login");
    }

    let projects: ProjectItem[] = [];
    let dbError: string | null = null;
    try {
        projects = await listProjects();
    } catch {
        dbError = "Gagal terhubung ke database MySQL (db_umkreativ). Pastikan server MySQL aktif dan database db_umkreativ sudah dibuat.";
    }

    return (
        <DashboardLayout user={user}>
            {dbError && (
                <div role="alert" className="brutal-card p-gutter-md rounded-lg border-2 border-ink bg-light-error-container text-light-on-error-container font-body text-body-sm">
                    {dbError}
                </div>
            )}
            <div className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-yellow-tint flex flex-wrap items-center justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                    <span className="brutal-badge self-start px-2.5 py-0.5 rounded-full border-2 border-ink bg-brand-mint text-on-brand-mint font-label text-label-sm">
                        SESI AKTIF
                    </span>
                    <h2 className="font-headline text-headline-md text-light-on-surface">
                        Selamat datang, {user.name}!
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                        Masuk sebagai <strong>{user.role}</strong> ({user.email})
                    </p>
                </div>
            </div>
            <KpiMetric />
            <WorkSpace projects={projects} />
        </DashboardLayout>
    );
}

export default function DashboardPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-light-surface-container-low p-gutter-xl font-body text-body-md text-light-on-surface-variant">
                    Memuat dashboard studio...
                </div>
            }
        >
            <DashboardContent />
        </Suspense>
    );
}
