const WorkSpace = () => {
    return (
        <>
            <section className="grid grid-cols-1 xl:grid-cols-12 items-start gap-gutter-lg">
                <div className="xl:col-span-8 flex flex-col gap-gutter-md">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                        <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">Antrean Proyek UMKM</h2>
                        <div className="flex flex-wrap items-center gap-gutter-sm" role="tablist" aria-label="Filter status proyek">
                            <button type="button" data-filter="all" className="filter-chip brutal-badge px-3 py-1 rounded-full border-2 border-ink bg-brand-yellow text-on-brand-yellow font-label text-label-sm">
                                <span data-design-text-token="label-sm">Semua</span>
                            </button>
                            <button type="button" data-filter="Dikerjakan" className="filter-chip px-3 py-1 rounded-full border-2 border-ink bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-mint-tint">
                                <span data-design-text-token="label-sm">Dikerjakan</span>
                            </button>
                            <button type="button" data-filter="Menunggu Revisi" className="filter-chip px-3 py-1 rounded-full border-2 border-ink bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-yellow-tint">
                                <span data-design-text-token="label-sm">Revisi</span>
                            </button>
                            <button type="button" data-filter="Selesai" className="filter-chip px-3 py-1 rounded-full border-2 border-ink bg-light-surface text-light-on-surface font-label text-label-sm hover:bg-success-container">
                                <span data-design-text-token="label-sm">Selesai</span>
                            </button>
                        </div>
                    </div>

                    <div data-component-id="table-standard" data-component-type="table" data-component-variant="standard" className="brutal-card w-full overflow-x-auto rounded-lg border-2 border-ink bg-light-surface">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-light-surface-container-low border-b-2 border-ink">
                                <tr>
                                    <th scope="col" className="px-gutter-lg py-3.5 font-label text-label-md text-light-on-surface">
                                        <span data-design-text-token="label-md">Klien UMKM</span>
                                    </th>
                                    <th scope="col" className="px-gutter-lg py-3.5 font-label text-label-md text-light-on-surface">
                                        <span data-design-text-token="label-md">Paket Layanan</span>
                                    </th>
                                    <th scope="col" className="px-gutter-lg py-3.5 font-label text-label-md text-light-on-surface">
                                        <span data-design-text-token="label-md">Status</span>
                                    </th>
                                    <th scope="col" className="px-gutter-lg py-3.5 font-label text-label-md text-light-on-surface text-right">
                                        <span data-design-text-token="label-md">Nilai</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody id="projects-tbody" className="divide-y-2 divide-light-outline-variant">
                                <tr data-status="Dikerjakan" className="hover:bg-yellow-tint transition-colors duration-state-change">
                                    <td className="px-gutter-lg py-4">
                                        <div className="flex flex-col">
                                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Kopi Sabang</span>
                                            <span className="font-mono text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">#UMK-2409 • Deadline 2 Jan</span>
                                        </div>
                                    </td>
                                    <td className="px-gutter-lg py-4 font-body text-body-md text-light-on-surface-variant">
                                        <span data-design-text-token="body-md">Paket Juara</span>
                                    </td>
                                    <td className="px-gutter-lg py-4">
                                        <span data-component-id="badge-status" data-component-type="badge" data-component-variant="status" role="status" className="brutal-badge inline-flex items-center px-3 py-1 rounded-full border-2 border-ink bg-brand-mint text-on-brand-mint font-label text-label-sm">
                                            <span data-design-text-token="label-sm">Dikerjakan</span>
                                        </span>
                                    </td>
                                    <td className="px-gutter-lg py-4 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                                        <span data-design-text-token="mono-md">Rp 699.000</span>
                                    </td>
                                </tr>

                                <tr data-status="Menunggu Revisi" className="hover:bg-yellow-tint transition-colors duration-state-change">
                                    <td className="px-gutter-lg py-4">
                                        <div className="flex flex-col">
                                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Dapur Bu Dewi</span>
                                            <span className="font-mono text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">#UMK-2408 • Deadline 31 Des</span>
                                        </div>
                                    </td>
                                    <td className="px-gutter-lg py-4 font-body text-body-md text-light-on-surface-variant">
                                        <span data-design-text-token="body-md">Paket Tumbuh</span>
                                    </td>
                                    <td className="px-gutter-lg py-4">
                                        <span data-component-id="badge-warning" data-component-type="badge" data-component-variant="warning" role="status" className="brutal-badge inline-flex items-center px-3 py-1 rounded-full border-2 border-ink bg-brand-yellow text-on-brand-yellow font-label text-label-sm">
                                            <span data-design-text-token="label-sm">Menunggu Revisi</span>
                                        </span>
                                    </td>
                                    <td className="px-gutter-lg py-4 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                                        <span data-design-text-token="mono-md">Rp 250.000</span>
                                    </td>
                                </tr>

                                <tr data-status="Dikerjakan" className="hover:bg-yellow-tint transition-colors duration-state-change">
                                    <td className="px-gutter-lg py-4">
                                        <div className="flex flex-col">
                                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Srikandi Modest</span>
                                            <span className="font-mono text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">#UMK-2407 • Deadline 4 Jan</span>
                                        </div>
                                    </td>
                                    <td className="px-gutter-lg py-4 font-body text-body-md text-light-on-surface-variant">
                                        <span data-design-text-token="body-md">Website &amp; Toko Online</span>
                                    </td>
                                    <td className="px-gutter-lg py-4">
                                        <span data-component-id="badge-status" data-component-type="badge" data-component-variant="status" role="status" className="brutal-badge inline-flex items-center px-3 py-1 rounded-full border-2 border-ink bg-brand-mint text-on-brand-mint font-label text-label-sm">
                                            <span data-design-text-token="label-sm">Dikerjakan</span>
                                        </span>
                                    </td>
                                    <td className="px-gutter-lg py-4 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                                        <span data-design-text-token="mono-md">Rp 1.500.000</span>
                                    </td>
                                </tr>

                                <tr data-status="Selesai" className="hover:bg-yellow-tint transition-colors duration-state-change">
                                    <td className="px-gutter-lg py-4">
                                        <div className="flex flex-col">
                                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Keripik Mas Gareng</span>
                                            <span className="font-mono text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">#UMK-2406 • Selesai 29 Des</span>
                                        </div>
                                    </td>
                                    <td className="px-gutter-lg py-4 font-body text-body-md text-light-on-surface-variant">
                                        <span data-design-text-token="body-md">Desain Kemasan</span>
                                    </td>
                                    <td className="px-gutter-lg py-4">
                                        <span data-component-id="badge-success" data-component-type="badge" data-component-variant="success" role="status" className="brutal-badge inline-flex items-center px-3 py-1 rounded-full border-2 border-ink bg-success-container text-on-success-container font-label text-label-sm">
                                            <span data-design-text-token="label-sm">Selesai</span>
                                        </span>
                                    </td>
                                    <td className="px-gutter-lg py-4 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                                        <span data-design-text-token="mono-md">Rp 699.000</span>
                                    </td>
                                </tr>

                                <tr data-status="Menunggu Revisi" className="hover:bg-yellow-tint transition-colors duration-state-change">
                                    <td className="px-gutter-lg py-4">
                                        <div className="flex flex-col">
                                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Bakmi Mbah Noto</span>
                                            <span className="font-mono text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">#UMK-2405 • Deadline 31 Des</span>
                                        </div>
                                    </td>
                                    <td className="px-gutter-lg py-4 font-body text-body-md text-light-on-surface-variant">
                                        <span data-design-text-token="body-md">Paket Starter</span>
                                    </td>
                                    <td className="px-gutter-lg py-4">
                                        <span data-component-id="badge-warning" data-component-type="badge" data-component-variant="warning" role="status" className="brutal-badge inline-flex items-center px-3 py-1 rounded-full border-2 border-ink bg-brand-yellow text-on-brand-yellow font-label text-label-sm">
                                            <span data-design-text-token="label-sm">Menunggu Revisi</span>
                                        </span>
                                    </td>
                                    <td className="px-gutter-lg py-4 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                                        <span data-design-text-token="mono-md">Rp 199.000</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="xl:col-span-4 flex flex-col gap-gutter-lg">
                    <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-yellow-tint text-on-yellow-tint flex flex-col justify-between gap-gutter-md">
                        <header className="flex items-start justify-between gap-gutter-sm">
                            <div className="flex flex-col gap-gutter-xs">
                                <span className="brutal-badge self-start px-2.5 py-0.5 rounded-full border-2 border-ink bg-brand-pink text-on-brand-pink font-label text-label-sm" data-design-text-token="label-sm">PRIORITAS HARI INI</span>
                                <h3 className="font-headline text-headline-sm" data-design-text-token="headline-sm">Dapur Bu Dewi — Revisi v2</h3>
                            </div>
                        </header>
                        <div>
                            <p className="font-body text-body-md text-light-on-surface text-pretty" data-design-text-token="body-md">
                                Klien minta ukuran font varian Sambal Cumi diperbesar pada label toples anti-minyak sebelum cetak.
                            </p>
                        </div>
                        <footer className="pt-gutter-sm border-t-2 border-ink flex items-center justify-between gap-gutter-sm">
                            <span className="font-mono text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">PIC: Nadia K.</span>
                            <button type="button" className="brutal-btn px-gutter-md py-2 rounded-md border-2 border-ink bg-brand-yellow text-on-brand-yellow font-label text-label-md">
                                <span data-design-text-token="label-md">Cek Preview</span>
                            </button>
                        </footer>
                    </article>
                    <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-light-surface text-light-on-surface flex flex-col gap-gutter-md">
                        <header className="flex items-center justify-between gap-gutter-sm">
                            <h3 className="font-headline text-headline-sm" data-design-text-token="headline-sm">Kapasitas Tim Desain</h3>
                            <span className="material-symbols-outlined text-headline-md text-ink" aria-hidden="true">palette</span>
                        </header>

                        <div className="flex flex-col gap-gutter-md">
                            <div className="flex flex-col gap-gutter-xs">
                                <div className="flex items-center justify-between">
                                    <span className="font-label text-label-md" data-design-text-token="label-md">Tim Branding &amp; Logo</span>
                                    <span className="font-mono text-label-sm tabular-nums" data-design-text-token="label-sm">4/5 slot</span>
                                </div>
                                <div className="w-full h-3 rounded-full border-2 border-ink bg-light-surface-container overflow-hidden">
                                    <div className="h-full w-4/5 bg-brand-mint"></div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-gutter-xs">
                                <div className="flex items-center justify-between">
                                    <span className="font-label text-label-md" data-design-text-token="label-md">Tim Sosmed &amp; Reels</span>
                                    <span className="font-mono text-label-sm tabular-nums" data-design-text-token="label-sm">6/6 penuh</span>
                                </div>
                                <div className="w-full h-3 rounded-full border-2 border-ink bg-light-surface-container overflow-hidden">
                                    <div className="h-full w-full bg-brand-pink"></div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-gutter-xs">
                                <div className="flex items-center justify-between">
                                    <span className="font-label text-label-md" data-design-text-token="label-md">Tim Web &amp; Marketplace</span>
                                    <span className="font-mono text-label-sm tabular-nums" data-design-text-token="label-sm">2/4 slot</span>
                                </div>
                                <div className="w-full h-3 rounded-full border-2 border-ink bg-light-surface-container overflow-hidden">
                                    <div className="h-full w-1/2 bg-brand-yellow"></div>
                                </div>
                            </div>
                        </div>
                    </article>
                </div>
            </section>
        </>
    )
}

export default WorkSpace