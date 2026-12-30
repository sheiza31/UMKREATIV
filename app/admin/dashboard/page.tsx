import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decodeSession, SESSION_COOKIE_NAME } from "@/app/lib/auth";
import AsideBar from "./components/AsdeBar";
import Header from "./components/Header";

export default async function DashboardPage() {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const user = decodeSession(token);

    if (!user) {
        redirect("/admin/login");
    }

    return (
        <div className="min-h-screen bg-light-background text-light-on-background flex flex-col lg:flex-row">
            <AsideBar user={user} />
            <div className="flex-1 flex flex-col min-w-0">
                <Header />
                <main className="flex-1 p-gutter-xl flex flex-col gap-gutter-lg bg-light-surface-container-low">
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

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
                        <div className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-light-surface flex flex-col gap-gutter-xs">
                            <span className="font-label text-label-sm text-light-on-surface-variant">PROYEK AKTIF</span>
                            <span className="font-headline text-display-lg-mobile text-light-on-surface">28</span>
                            <span className="font-body text-body-sm text-success">+4 minggu ini</span>
                        </div>
                        <div className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-mint-tint flex flex-col gap-gutter-xs">
                            <span className="font-label text-label-sm text-light-on-surface-variant">KLIEN PUAS</span>
                            <span className="font-headline text-display-lg-mobile text-light-on-surface">98%</span>
                            <span className="font-body text-body-sm text-light-on-surface-variant">120+ Brand Lokal</span>
                        </div>
                        <div className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-pink-tint flex flex-col gap-gutter-xs">
                            <span className="font-label text-label-sm text-light-on-surface-variant">RATING STUDIO</span>
                            <span className="font-headline text-display-lg-mobile text-light-on-surface">4.9/5</span>
                            <span className="font-body text-body-sm text-light-on-surface-variant">Dari 50+ ulasan UMKM</span>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
