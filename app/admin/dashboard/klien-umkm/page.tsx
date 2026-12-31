import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decodeSession, SESSION_COOKIE_NAME } from "@/app/lib/auth";
import { listProjects, type ProjectItem } from "@/app/lib/projects";
import ClientCard from "./components/ClientCard";
import KlienUmkmLayout from "./layouts/layout";

async function KlienUmkmContent() {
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
        <KlienUmkmLayout user={user}>
            {dbError && (
                <div role="alert" className="brutal-card p-gutter-md rounded-lg border-2 border-ink bg-light-error-container text-light-on-error-container font-body text-body-sm">
                    {dbError}
                </div>
            )}
            <ClientCard projects={projects} />
        </KlienUmkmLayout>
    );
}

export default function KlienUmkmPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-light-surface-container-low p-gutter-xl font-body text-body-md text-light-on-surface-variant">
                    Memuat daftar klien UMKM...
                </div>
            }
        >
            <KlienUmkmContent />
        </Suspense>
    );
}
