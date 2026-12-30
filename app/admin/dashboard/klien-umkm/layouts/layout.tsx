import type { SessionUser } from "@/app/lib/auth";
import AsideBar from "@/app/components/AsideBar";
import Header from "@/app/components/Header";

interface KlienUmkmLayoutProps {
    children: React.ReactNode;
    user?: SessionUser | null;
    title?: string;
    subtitle?: string;
}

export default function KlienUmkmLayout({
    children,
    user,
    title = "Klien UMKM",
    subtitle = "Kelola kontak WhatsApp, kategori usaha, dan paket aktif klien",
}: KlienUmkmLayoutProps) {
    return (
        <div className="bg-light-surface-container-low text-light-on-background font-body antialiased">
            <div className="min-h-screen w-full flex flex-col lg:flex-row">
                <AsideBar user={user} />
                <div className="flex-1 flex flex-col min-w-0">
                    <Header title={title} subtitle={subtitle} />
                    <main className="p-gutter-xl flex flex-col gap-gutter-xl max-w-7xl w-full">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
