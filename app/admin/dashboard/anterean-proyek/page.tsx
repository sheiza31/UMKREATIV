import DashboardLayout from "../layouts/layout";

export default function AntereanProyekPage() {
    return (
        <DashboardLayout>
            <div className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-light-surface">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                    Antrean Proyek
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                    Daftar antrean proyek UMKM akan tampil di sini.
                </p>
            </div>
        </DashboardLayout>
    );
}
