import Image from "next/image"
const AsideBar = () => {
    return (
        <>
            <aside className="hidden lg:flex lg:col-span-6 bg-yellow-tint border-l-2 border-ink p-section flex-col justify-center items-center relative">
                <div className="w-full max-w-lg flex flex-col gap-gutter-lg items-center">
                    <div className="w-full flex items-center justify-between gap-gutter-md">
                        <span className="brutal-badge inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-ink bg-brand-mint text-on-brand-mint font-label text-label-md" data-design-text-token="label-md">
                            50+ UMKM NAIK KELAS
                        </span>
                        <span className="brutal-badge inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-ink bg-light-surface text-light-on-surface font-label text-label-sm" data-design-text-token="label-sm">
                            &#34;Halo Juragan! Aku Kreki!&#34;
                        </span>
                    </div>
                    <div className="brutal-card w-full p-gutter-xl rounded-xl border-2 border-ink bg-brand-yellow flex flex-col items-center gap-gutter-lg">
                        <div className="w-64 h-64 rounded-lg border-2 border-ink bg-light-surface overflow-hidden flex items-center justify-center p-gutter-md">
                            <Image
                                width={256}
                                height={256}
                                src="/kreki-mascot.jpg"
                                alt="Ilustrasi maskot Kreki UMKREATIV"
                                className="w-full h-full object-contain rounded-md"
                            />
                        </div>
                        <div className="w-full flex flex-col gap-gutter-xs text-center">
                            <h2 className="font-headline text-headline-md text-on-brand-yellow" data-design-text-token="headline-md">
                                Operasional Agensi Sat-Set
                            </h2>
                            <p className="font-body text-body-md text-on-brand-yellow text-pretty" data-design-text-token="body-md">
                                Pantau 28 proyek aktif dari Kopi Sabang hingga Srikandi Modest tanpa ribet spreadsheet.
                            </p>
                        </div>
                    </div>
                    <div className="w-full grid grid-cols-3 gap-gutter-md">
                        <div className="brutal-badge p-gutter-md rounded-md border-2 border-ink bg-light-surface text-center">
                            <p className="font-headline text-headline-sm tabular-nums" data-design-text-token="headline-sm">120+</p>
                            <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Brand Lokal</p>
                        </div>
                        <div className="brutal-badge p-gutter-md rounded-md border-2 border-ink bg-mint-tint text-center">
                            <p className="font-headline text-headline-sm tabular-nums" data-design-text-token="headline-sm">98%</p>
                            <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Klien Puas</p>
                        </div>
                        <div className="brutal-badge p-gutter-md rounded-md border-2 border-ink bg-pink-tint text-center">
                            <p className="font-headline text-headline-sm tabular-nums" data-design-text-token="headline-sm">4.9/5</p>
                            <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Rating Studio</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    )
}

export default AsideBar