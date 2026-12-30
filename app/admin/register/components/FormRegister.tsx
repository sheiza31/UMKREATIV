const FormRegister = () => {
    return (
        <>
            <div className="w-full max-w-md mx-auto my-gutter-xl flex flex-col gap-gutter-lg">
                <div className="flex flex-col gap-gutter-sm">
                    <span className="brutal-badge self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-ink bg-brand-pink text-on-brand-pink font-label text-label-sm" data-design-text-token="label-sm">
                        REGISTRASI TIM STUDIO
                    </span>
                    <h1 className="font-headline text-headline-lg text-light-on-surface text-balance" data-design-text-token="headline-lg">
                        Gabung Tim Kreatif UMKREATIV
                    </h1>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token="body-md">
                        Daftarkan akun admin atau desainer kamu untuk mulai mengelola proyek dan brief klien UMKM.
                    </p>
                </div>

                <form id="register-form" className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-light-surface flex flex-col gap-gutter-md">
                      <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-gutter-xs w-full">
                        <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Nama Lengkap</span>
                        <input type="text" required placeholder="Contoh: Nadia Kusuma" className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0 focus:border-ink" />
                    </label>

                
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                        <label className="flex flex-col gap-gutter-xs w-full">
                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Divisi Studio</span>
                            <select className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0 focus:border-ink">
                                <option value="admin">Admin Proyek</option>
                                <option value="branding">Desainer Branding</option>
                                <option value="sosmed">Kreator Konten</option>
                                <option value="web">Web &amp; Marketplace</option>
                            </select>
                        </label>
                        <label className="flex flex-col gap-gutter-xs w-full">
                            <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Nomor WhatsApp</span>
                            <input type="tel" inputMode="numeric" placeholder="0812-3456-7890" className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0 focus:border-ink"/>
                        </label>
                    </div>

                    <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-gutter-xs w-full">
                        <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Email Kerja</span>
                        <div className="brutal-input flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface">
                            <span className="material-symbols-outlined text-light-on-surface-variant text-headline-sm" aria-hidden="true">mail</span>
                            <input type="email" required placeholder="nama@umkreativ.id" inputMode="email" className="w-full border-0 p-0 bg-transparent text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0" />
                        </div>
                    </label>

                    <div className="flex flex-col gap-gutter-xs w-full">
                        <label htmlFor="reg-password" className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Buat Kata Sandi</label>
                        <div className="brutal-input flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface">
                            <span className="material-symbols-outlined text-light-on-surface-variant text-headline-sm" aria-hidden="true">lock</span>
                            <input id="reg-password" type="password" required placeholder="Minimal 8 karakter" autoComplete="new-password" className="w-full border-0 p-0 bg-transparent text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0" />
                            <button type="button" id="toggle-reg-password" aria-label="Tampilkan kata sandi" className="text-light-on-surface-variant hover:text-light-on-surface inline-flex items-center">
                                <span className="material-symbols-outlined text-headline-sm" id="toggle-reg-icon">visibility</span>
                            </button>
                        </div>
                    </div>

                    <button data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="submit" className="brutal-btn w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md border-2 border-ink bg-brand-yellow text-on-brand-yellow font-label text-label-lg">
                        <span data-design-text-token="label-lg">Daftar &amp; Masuk Dashboard</span>
                        <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">rocket_launch</span>
                    </button>
                </form>

                <p className="font-body text-body-sm text-light-on-surface-variant text-center" data-design-text-token="body-sm">
                    Sudah terdaftar di sistem studio? <a href="../login/Login.html" className="font-label text-label-md text-light-on-surface underline decoration-2 underline-offset-4">Masuk sekarang</a>
                </p>
            </div>

        </>
    )
}

export default FormRegister