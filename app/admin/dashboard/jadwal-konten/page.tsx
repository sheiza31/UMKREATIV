import { Suspense } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { decodeSession, SESSION_COOKIE_NAME } from "@/app/lib/auth";
import { getScheduleStore, type ContentScheduleItem } from "@/app/lib/schedules";
import JadwalKontenLayout from "./layouts/layout";
import WeeklySchedule from "./components/WeeklySchedule";

async function fetchSchedules(): Promise<ContentScheduleItem[]> {
    try {
        const headerList = await headers();
        const host = headerList.get("host");
        if (host) {
            const proto = headerList.get("x-forwarded-proto") ?? "http";
            const res = await fetch(`${proto}://${host}/api/schedules`, {
                cache: "no-store",
            });
            if (res.ok) {
                const data = await res.json();
                if (Array.isArray(data.schedules)) {
                    return data.schedules;
                }
            }
        }
    } catch {
        // Fallback to direct store if internal HTTP fetch is unavailable
    }

    return getScheduleStore();
}

async function JadwalKontenContent() {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const user = decodeSession(token);

    if (!user) {
        redirect("/admin/login");
    }

    const schedules = await fetchSchedules();

    return (
        <JadwalKontenLayout user={user}>
            <WeeklySchedule initialSchedules={schedules} />
        </JadwalKontenLayout>
    );
}

export default function JadwalKontenPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-light-surface-container-low p-gutter-xl font-body text-body-md text-light-on-surface-variant">
                    Memuat jadwal konten...
                </div>
            }
        >
            <JadwalKontenContent />
        </Suspense>
    );
}
