import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decodeSession, SESSION_COOKIE_NAME } from "@/app/lib/auth";
import { listSchedules, type ContentScheduleItem } from "@/app/lib/schedules";
import JadwalKontenLayout from "./layouts/layout";
import WeeklySchedule from "./components/WeeklySchedule";

async function JadwalKontenContent() {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const user = decodeSession(token);

    if (!user) {
        redirect("/admin/login");
    }

    let schedules: ContentScheduleItem[] = [];
    let dbError: string | null = null;
    try {
        schedules = await listSchedules();
    } catch {
        dbError = "Gagal terhubung ke database MySQL (db_umkreativ). Pastikan server MySQL aktif dan database db_umkreativ sudah dibuat.";
    }

    return (
        <JadwalKontenLayout user={user}>
            {dbError && (
                <div role="alert" className="brutal-card p-gutter-md rounded-lg border-2 border-ink bg-light-error-container text-light-on-error-container font-body text-body-sm">
                    {dbError}
                </div>
            )}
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
