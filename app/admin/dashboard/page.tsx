import { Suspense } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { decodeSession, SESSION_COOKIE_NAME } from "@/app/lib/auth";
import { getProjectStore, type ProjectItem } from "@/app/lib/projects";
import DashboardLayout from "./layouts/layout";
import KpiMetric from "./components/KpiMetric";
import WorkSpace from "./components/WorkSpace";

async function fetchProjects(): Promise<ProjectItem[]> {
    try {
        const headerList = await headers();
        const host = headerList.get("host");
        if (host) {
            const proto = headerList.get("x-forwarded-proto") ?? "http";
            const res = await fetch(`${proto}://${host}/api/projects`, {
                cache: "no-store",
            });
            if (res.ok) {
                const data = await res.json();
                if (Array.isArray(data.projects)) {
                    return data.projects;
                }
            }
        }
    } catch {
        // Fallback to direct store if internal HTTP fetch is unavailable
    }

    return getProjectStore();
}

async function DashboardContent() {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const user = decodeSession(token);

    if (!user) {
        redirect("/admin/login");
    }

    const projects = await fetchProjects();

    return (
        <DashboardLayout user={user}>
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
