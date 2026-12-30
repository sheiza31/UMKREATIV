import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decodeSession, SESSION_COOKIE_NAME } from "@/app/lib/auth";
import DashboardLayout from "./layouts/layout";
import KpiMetric from "./components/KpiMetric";
import WorkSpace from "./components/WorkSpace";

export default async function DashboardPage() {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const user = decodeSession(token);

    if (!user) {
        redirect("/admin/login");
    }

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
            <WorkSpace />
        </DashboardLayout>
    );
}
