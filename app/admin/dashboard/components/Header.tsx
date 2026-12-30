const Header = () => {
    return (
        <>
            <header className="bg-light-surface border-b-2 border-ink px-gutter-xl py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
                <div className="flex flex-col">
                    <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">Ringkasan Studio</h1>
                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Rabu, 30 Des 2026 • Antrean harian terpantau aman</p>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-md">
                    <div className="brutal-input flex items-center gap-gutter-sm px-gutter-md py-2 rounded-md border-2 border-ink bg-light-surface w-64">
                        <span className="material-symbols-outlined text-light-on-surface-variant text-headline-sm" aria-hidden="true">search</span>
                        <input id="project-search" type="search" placeholder="Cari klien atau kode..." className="w-full border-0 p-0 bg-transparent text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0" />
                    </div>
                    <button data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Notifikasi" className="brutal-btn inline-flex items-center justify-center w-10 h-10 rounded-full border-2 border-ink bg-brand-mint text-on-brand-mint">
                        <span className="material-symbols-outlined text-headline-sm">notifications</span>
                    </button>
                    <button data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" type="button" className="brutal-btn inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-md border-2 border-ink bg-brand-yellow text-on-brand-yellow font-label text-label-md">
                        <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">add_circle</span>
                        <span data-design-text-token="label-md">Tambah Proyek</span>
                    </button>
                </div>
            </header>
        </>
    )
}

export default Header