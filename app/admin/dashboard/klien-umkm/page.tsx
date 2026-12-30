import { Suspense } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { decodeSession, SESSION_COOKIE_NAME } from "@/app/lib/auth";
import { getProjectStore, type ProjectItem } from "@/app/lib/projects";
import ClientCard from "./components/ClientCard";
import KlienUmkmLayout from "./layouts/layout";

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

async function KlienUmkmContent() {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const user = decodeSession(token);

    if (!user) {
        redirect("/admin/login");
    }

    const projects = await fetchProjects();

    return (
        <KlienUmkmLayout user={user}>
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
