import Image from "next/image";
const AsideBar = () => {
    return (
        <aside className="hidden lg:flex lg:col-span-6 bg-mint-tint border-l-2 border-ink p-section flex-col justify-center items-center">
            <div className="w-full max-w-lg flex flex-col gap-gutter-lg">
                <span className="brutal-badge self-start inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-ink bg-brand-yellow text-on-brand-yellow font-label text-label-md" data-design-text-token="label-md">
                    ALUR KERJA SAT-SET
                </span>

                <div className="brutal-card p-gutter-xl rounded-xl border-2 border-ink bg-light-surface flex flex-col gap-gutter-lg">
                    <div className="flex items-center gap-gutter-md">
                        <div className="w-20 h-20 rounded-lg border-2 border-ink bg-brand-yellow overflow-hidden shrink-0 p-1">
                            <Image
                                width={80}
                                height={80}
                                src="/kreki-mascot.jpg"
                                alt="Maskot Kreki"
                                className="w-full h-full object-contain bg-light-surface rounded-sm"
                            />
                        </div>
                        <div className="flex flex-col gap-gutter-xs">
                            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">
                                4 Langkah Proyek UMKM
                            </h2>
                            <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                                Standar pengerjaan cepat tim UMKREATIV Studio
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-gutter-md">
                        <div className="p-gutter-md rounded-md border-2 border-ink bg-yellow-tint flex items-center justify-between gap-gutter-md">
                            <div className="flex flex-col">
                                <span className="font-headline text-headline-sm" data-design-text-token="headline-sm">1. Kenalan &amp; Ngopi</span>
                                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Brief target pasar &amp; paket layanan</span>
                            </div>
                            <span className="brutal-badge px-2.5 py-1 rounded-full border-2 border-ink bg-light-surface font-mono text-label-sm" data-design-text-token="label-sm">1 HARI</span>
                        </div>

                        <div className="p-gutter-md rounded-md border-2 border-ink bg-mint-tint flex items-center justify-between gap-gutter-md">
                            <div className="flex flex-col">
                                <span className="font-headline text-headline-sm" data-design-text-token="headline-sm">2. Racik Strategi</span>
                                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Moodboard visual &amp; palet warna</span>
                            </div>
                            <span className="brutal-badge px-2.5 py-1 rounded-full border-2 border-ink bg-light-surface font-mono text-label-sm" data-design-text-token="label-sm">2 HARI</span>
                        </div>

                        <div className="p-gutter-md rounded-md border-2 border-ink bg-pink-tint flex items-center justify-between gap-gutter-md">
                            <div className="flex flex-col">
                                <span className="font-headline text-headline-sm" data-design-text-token="headline-sm">3. Eksekusi &amp; Launching</span>
                                <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Produksi file master &amp; serah terima</span>
                            </div>
                            <span className="brutal-badge px-2.5 py-1 rounded-full border-2 border-ink bg-brand-yellow font-mono text-label-sm" data-design-text-token="label-sm">3–5 HARI</span>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default AsideBar;