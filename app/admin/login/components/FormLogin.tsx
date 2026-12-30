const FormLogin = () => {
    return (
        <>
            <div className="w-full max-w-md mx-auto my-gutter-xl flex flex-col gap-gutter-lg">
                <div className="flex flex-col gap-gutter-sm">
                    <span className="brutal-badge self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-ink bg-brand-mint text-on-brand-mint font-label text-label-sm" data-design-text-token="label-sm">
                        PORTAL ADMIN STUDIO
                    </span>
                    <h1 className="font-headline text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
                        Masuk ke Studio, Gaspol Kerja!
                    </h1>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                        Kelola antrean order UMKM, pantau revisi desain, dan cek omzet studio dalam satu dasbor sat-set.
                    </p>
                </div>

                <form id="login-form" className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-light-surface flex flex-col gap-gutter-md">
                    <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-gutter-xs w-full">
                        <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Email Studio</span>
                        <div className="brutal-input flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface">
                            <span className="material-symbols-outlined text-light-on-surface-variant text-headline-sm" aria-hidden="true">mail</span>
                            <input type="email" required placeholder="admin@umkreativ.id" inputMode="email" className="w-full  border-none outline-none p-0 bg-transparent text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant" />
                        </div>
                    </label>
                    <div className="flex flex-col gap-gutter-xs w-full">
                        <div className="flex items-center justify-between gap-gutter-sm">
                            <label htmlFor="login-password" className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Kata Sandi</label>
                            <a href="#" className="font-label text-label-sm text-light-on-surface-variant underline hover:text-light-on-surface" data-design-text-token="label-sm">Lupa sandi?</a>
                        </div>
                        <div className="brutal-input flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface">
                            <span className="material-symbols-outlined text-light-on-surface-variant text-headline-sm" aria-hidden="true">lock</span>
                            <input id="login-password" type="password" required defaultValue="satset2026" placeholder="Masukkan kata sandi" autoComplete="current-password" className="w-full border-0 p-0 bg-transparent text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0" />
                            <button type="button" id="toggle-password" aria-label="Tampilkan kata sandi" className="text-light-on-surface-variant hover:text-light-on-surface inline-flex items-center">
                                <span className="material-symbols-outlined text-headline-sm" id="toggle-icon">visibility</span>
                            </button>
                        </div>
                    </div>
                    <label className="inline-flex items-center gap-gutter-sm cursor-pointer">
                        <input type="checkbox" defaultChecked className="w-4 h-4 rounded-sm border-2 border-ink text-ink focus:ring-0" />
                        <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Ingat perangkat ini selama 30 hari</span>
                    </label>
                    <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="submit" className="brutal-btn w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md border-2 border-ink bg-brand-yellow text-on-brand-yellow font-label text-label-lg">
                        <span data-design-text-token="label-lg">Masuk ke Studio</span>
                        <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">arrow_forward</span>
                    </button>

                    <div className="flex items-center gap-gutter-sm my-gutter-xs">
                        <div className="h-0.5 flex-1 bg-light-outline-variant"></div>
                        <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">ATAU MASUK CEPAT</span>
                        <div className="h-0.5 flex-1 bg-light-outline-variant"></div>
                    </div>
                    <a data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" href="../dashboard/Dashboard.html" className="brutal-btn w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-label text-label-md">
                        <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">passkey</span>
                        <span data-design-text-token="label-md">Masuk dengan Google Workspace</span>
                    </a>
                </form>

                <p className="font-body text-body-sm text-light-on-surface-variant text-center" data-design-text-token="body-sm">
                    Admin baru bergabung di tim? <a href="../register/Register.html" className="font-label text-label-md text-light-on-surface underline decoration-2 underline-offset-4">Daftar akun di sini</a>
                </p>
            </div>

        </>
    )
}

export default FormLogin