const FilterBar = () => {
    return (
        <>
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                    <span className="brutal-badge px-3 py-1 rounded-full border-2 border-ink bg-brand-yellow text-on-brand-yellow font-label text-label-sm" data-design-text-token="label-sm">Semua Divisi (10)</span>
                    <span className="px-3 py-1 rounded-full border-2 border-ink bg-light-surface text-light-on-surface font-label text-label-sm" data-design-text-token="label-sm">Branding</span>
                    <span className="px-3 py-1 rounded-full border-2 border-ink bg-light-surface text-light-on-surface font-label text-label-sm" data-design-text-token="label-sm">Sosmed &amp; Reels</span>
                    <span className="px-3 py-1 rounded-full border-2 border-ink bg-light-surface text-light-on-surface font-label text-label-sm" data-design-text-token="label-sm">Kemasan &amp; Web</span>
                </div>
                <span className="font-mono text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">Urutkan: Deadline Terdekat</span>
            </div>
        </>
    )
}

export default FilterBar