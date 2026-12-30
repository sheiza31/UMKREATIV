import Link from "next/link"
const AsideBar = () => {
    return (
        <>
            <aside className="w-full lg:w-64 shrink-0 min-h-[1024px] bg-light-surface border-b-2 lg:border-b-0 lg:border-r-2 border-ink p-gutter-lg flex flex-col justify-between gap-gutter-xl" data-stitch-vh="min-h-[1024px]===min-h-screen">
                <div className="flex flex-col gap-gutter-xl">
                    <Link href="#" className="inline-flex items-center gap-gutter-sm">
                        <span className="brutal-badge inline-flex items-center justify-center w-9 h-9 rounded-md border-2 border-ink bg-brand-yellow text-on-brand-yellow">
                            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">storefront</span>
                        </span>
                        <span className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">UMKREATIV</span>
                        <span className="brutal-badge inline-flex items-center px-2 py-0.5 rounded-full border-2 border-ink bg-brand-mint text-on-brand-mint font-label text-label-sm" data-design-text-token="label-sm">STUDIO</span>
                    </Link>
                    <nav aria-label="Navigasi Admin Studio" className="flex flex-col gap-gutter-sm">
                        <Link href="#" className="brutal-btn flex items-center justify-between gap-gutter-sm px-gutter-md py-2.5 rounded-md border-2 border-ink bg-brand-yellow text-on-brand-yellow font-label text-label-md">
                            <span className="flex items-center gap-gutter-sm">
                                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">dashboard</span>
                                <span data-design-text-token="label-md">Ringkasan</span>
                            </span>
                        </Link>

                        <Link href="#" className="flex items-center justify-between gap-gutter-sm px-gutter-md py-2.5 rounded-md border-2 border-transparent hover:border-ink hover:bg-yellow-tint text-light-on-surface font-label text-label-md transition-colors duration-state-change">
                            <span className="flex items-center gap-gutter-sm">
                                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">assignment</span>
                                <span data-design-text-token="label-md">Antrean Proyek</span>
                            </span>
                            <span data-component-id="badge-numeric" data-component-type="badge" data-component-variant="numeric" role="status" className="brutal-badge inline-flex items-center justify-center min-w-[24px] h-6 px-2 rounded-full border-2 border-ink bg-brand-pink text-on-brand-pink font-mono text-label-sm tabular-nums">
                                <span data-design-text-token="label-sm">4</span>
                            </span>
                        </Link>

                        <Link href="#" className="flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-md border-2 border-transparent hover:border-ink hover:bg-yellow-tint text-light-on-surface font-label text-label-md transition-colors duration-state-change">
                            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">groups</span>
                            <span data-design-text-token="label-md">Klien UMKM</span>
                        </Link>

                        <Link href="#" className="flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-md border-2 border-transparent hover:border-ink hover:bg-yellow-tint text-light-on-surface font-label text-label-md transition-colors duration-state-change">
                            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">calendar_month</span>
                            <span data-design-text-token="label-md">Jadwal Konten</span>
                        </Link>

                        <Link href="#" className="flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-md border-2 border-transparent hover:border-ink hover:bg-yellow-tint text-light-on-surface font-label text-label-md transition-colors duration-state-change">
                            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">payments</span>
                            <span data-design-text-token="label-md">Keuangan &amp; Paket</span>
                        </Link>

                        <Link href="#" className="flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-md border-2 border-transparent hover:border-ink hover:bg-yellow-tint text-light-on-surface font-label text-label-md transition-colors duration-state-change">
                            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">settings</span>
                            <span data-design-text-token="label-md">Pengaturan</span>
                        </Link>
                    </nav>
                </div>
                <div className="p-gutter-md rounded-lg border-2 border-ink bg-mint-tint flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                        <span className="brutal-badge inline-flex items-center justify-center w-9 h-9 rounded-full border-2 border-ink bg-brand-yellow font-label text-label-md" data-design-text-token="label-md">RP</span>
                        <div className="flex flex-col">
                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Raka Pratama</span>
                            <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Lead Studio</span>
                        </div>
                    </div>
                    <Link href="../login/Login.html" aria-label="Keluar dari Studio" className="inline-flex items-center justify-center w-8 h-8 rounded-md border-2 border-ink bg-light-surface hover:bg-pink-tint text-light-on-surface">
                        <span className="material-symbols-outlined text-body-lg" aria-hidden="true">logout</span>
                    </Link>
                </div>
            </aside>

        </>
    )
}

export default AsideBar