const KpiMetric = () => {
    return (
        <>
            <section aria-label="Metrik Utama Studio" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 items-stretch gap-gutter-lg">
                <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="brutal-card h-full p-gutter-lg rounded-lg border-2 border-ink bg-mint-tint text-on-mint-tint flex flex-col justify-between gap-gutter-sm">
                    <header className="flex items-center justify-between gap-gutter-sm">
                        <h2 className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">PROYEK AKTIF</h2>
                        <span className="material-symbols-outlined text-headline-md text-ink" aria-hidden="true">rocket_launch</span>
                    </header>
                    <div className="flex flex-col gap-gutter-xs">
                        <p className="font-headline text-headline-lg tabular-nums" data-design-text-token="headline-lg">28</p>
                        <p className="font-body text-body-sm text-success" data-design-text-token="body-sm">+6 proyek baru minggu ini</p>
                    </div>
                </article>
                <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="brutal-card h-full p-gutter-lg rounded-lg border-2 border-ink bg-yellow-tint text-on-yellow-tint flex flex-col justify-between gap-gutter-sm">
                    <header className="flex items-center justify-between gap-gutter-sm">
                        <h2 className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">MENUNGGU REVISI</h2>
                        <span className="material-symbols-outlined text-headline-md text-ink" aria-hidden="true">rate_review</span>
                    </header>
                    <div className="flex flex-col gap-gutter-xs">
                        <p className="font-headline text-headline-lg tabular-nums" data-design-text-token="headline-lg">4</p>
                        <p className="font-body text-body-sm text-warning" data-design-text-token="body-sm">2 deadline hari ini</p>
                    </div>
                </article>
                <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="brutal-card h-full p-gutter-lg rounded-lg border-2 border-ink bg-light-surface text-light-on-surface flex flex-col justify-between gap-gutter-sm">
                    <header className="flex items-center justify-between gap-gutter-sm">
                        <h2 className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">OMZET BULAN INI</h2>
                        <span className="material-symbols-outlined text-headline-md text-ink" aria-hidden="true">account_balance_wallet</span>
                    </header>
                    <div className="flex flex-col gap-gutter-xs">
                        <p className="font-headline text-headline-lg tabular-nums" data-design-text-token="headline-lg">Rp 24,8 Jt</p>
                        <p className="font-body text-body-sm text-success" data-design-text-token="body-sm">+18% dibanding Nov</p>
                    </div>
                </article>
                <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="brutal-card h-full p-gutter-lg rounded-lg border-2 border-ink bg-pink-tint text-on-pink-tint flex flex-col justify-between gap-gutter-sm">
                    <header className="flex items-center justify-between gap-gutter-sm">
                        <h2 className="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">RATING KLIEN</h2>
                        <span className="material-symbols-outlined text-headline-md text-ink" aria-hidden="true">star</span>
                    </header>
                    <div className="flex flex-col gap-gutter-xs">
                        <p className="font-headline text-headline-lg tabular-nums" data-design-text-token="headline-lg">4.9/5</p>
                        <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Dari 52 pengusaha lokal</p>
                    </div>
                </article>
            </section>

        </>
    )
}

export default KpiMetric