import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decodeSession, SESSION_COOKIE_NAME } from "@/app/lib/auth";
import { getStudioSettings, listTeamMembers } from "@/app/lib/settings";
import {
    getUsernameSlug,
    type StudioSettings,
    type TeamMemberItem,
} from "@/app/lib/user-utils";
import PengaturanLayout from "../layouts/layout";
import TeamAccess from "../components/TeamAccess";
import WorkFlow from "../components/WorkFlow";
import StudioIdentity from "../components/StudioIdentity";
import DangerSection from "../components/DangerSection";

interface PengaturanPageProps {
    params: Promise<{ username: string }>;
}

const FALLBACK_SETTINGS: StudioSettings = {
    id: "default",
    studioName: "UMKREATIV Studio",
    whatsappCs: "0896-7355-7846",
    branches: "Jakarta • Bandung • Surabaya",
    notifyRevisionWa: true,
    notifyDeadlineH1: true,
};

async function PengaturanContent({ params }: PengaturanPageProps) {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const user = decodeSession(token);

    if (!user) {
        redirect("/admin/login");
    }

    const { username } = await params;
    const expectedSlug = getUsernameSlug(user.name);
    if (username.toLowerCase() !== expectedSlug) {
        redirect(`/admin/dashboard/pengaturan/${expectedSlug}`);
    }

    let settings: StudioSettings = FALLBACK_SETTINGS;
    let team: TeamMemberItem[] = [];
    let dbError: string | null = null;
    try {
        [settings, team] = await Promise.all([
            getStudioSettings(),
            listTeamMembers(),
        ]);
    } catch {
        dbError = "Gagal terhubung ke database MySQL (db_umkreativ). Pastikan server MySQL aktif dan database db_umkreativ sudah dibuat.";
    }

    return (
        <PengaturanLayout
            user={user}
            title={`Pengaturan • ${user.name}`}
            subtitle={`Profil aktif @${expectedSlug} • ${user.role}`}
        >
            {dbError && (
                <div role="alert" className="brutal-card p-gutter-md rounded-lg border-2 border-ink bg-light-error-container text-light-on-error-container font-body text-body-sm">
                    {dbError}
                </div>
            )}

            <section className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-yellow-tint flex flex-wrap items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-md">
                    <span className="brutal-badge inline-flex items-center justify-center w-12 h-12 rounded-full border-2 border-ink bg-brand-mint font-headline text-headline-sm">
                        {user.initials}
                    </span>
                    <div className="flex flex-col">
                        <span className="font-headline text-headline-sm text-light-on-surface">
                            {user.name}
                        </span>
                        <span className="font-mono text-body-sm text-light-on-surface-variant">
                            @{expectedSlug} • {user.email}
                        </span>
                    </div>
                </div>
                <span className="brutal-badge px-3 py-1 rounded-full border-2 border-ink bg-light-surface font-label text-label-sm">
                    {user.role}
                </span>
            </section>

            <StudioIdentity initialSettings={settings} />
            <WorkFlow initialSettings={settings} />
            <TeamAccess members={team} currentUserEmail={user.email} />
            <DangerSection />
        </PengaturanLayout>
    );
}

export default function PengaturanPage({ params }: PengaturanPageProps) {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-light-surface-container-low p-gutter-xl font-body text-body-md text-light-on-surface-variant">
                    Memuat pengaturan studio...
                </div>
            }
        >
            <PengaturanContent params={params} />
        </Suspense>
    );
}
