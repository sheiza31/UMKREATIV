"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const FormRegister = () => {
    const router = useRouter();
    const [name, setName] = useState("");
    const [division, setDivision] = useState("admin");
    const [whatsapp, setWhatsapp] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, division, whatsapp, email, password }),
            });

            const data = await res.json();
            if (!res.ok) {
                setError(data.error ?? "Gagal mendaftar akun.");
                return;
            }

            router.push("/admin/dashboard");
            router.refresh();
        } catch {
            setError("Terjadi kesalahan jaringan. Coba lagi.");
        } finally {
            setLoading(false);
        }
    };

    return (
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

            <form id="register-form" onSubmit={handleSubmit} className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-light-surface flex flex-col gap-gutter-md">
                {error && (
                    <div role="alert" className="p-gutter-sm rounded-md border-2 border-ink bg-light-error-container text-light-on-error-container font-body text-body-sm">
                        {error}
                    </div>
                )}

                <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-gutter-xs w-full">
                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Nama Lengkap</span>
                    <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Contoh: Nadia Kusuma"
                        className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0 focus:border-ink"
                    />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs w-full">
                        <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Divisi Studio</span>
                        <select
                            value={division}
                            onChange={(e) => setDivision(e.target.value)}
                            className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md focus:outline-none focus:ring-0 focus:border-ink"
                        >
                            <option value="admin">Admin Proyek</option>
                            <option value="branding">Desainer Branding</option>
                            <option value="sosmed">Kreator Konten</option>
                            <option value="web">Web &amp; Marketplace</option>
                        </select>
                    </label>
                    <label className="flex flex-col gap-gutter-xs w-full">
                        <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Nomor WhatsApp</span>
                        <input
                            type="tel"
                            inputMode="numeric"
                            value={whatsapp}
                            onChange={(e) => setWhatsapp(e.target.value)}
                            placeholder="0812-3456-7890"
                            className="brutal-input w-full px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0 focus:border-ink"
                        />
                    </label>
                </div>

                <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-gutter-xs w-full">
                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Email Kerja</span>
                    <div className="brutal-input flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface">
                        <span className="material-symbols-outlined text-light-on-surface-variant text-headline-sm" aria-hidden="true">mail</span>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="nama@umkreativ.id"
                            inputMode="email"
                            className="w-full border-0 p-0 bg-transparent text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                        />
                    </div>
                </label>

                <div className="flex flex-col gap-gutter-xs w-full">
                    <label htmlFor="reg-password" className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">Buat Kata Sandi</label>
                    <div className="brutal-input flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-md border-2 border-ink bg-light-surface">
                        <span className="material-symbols-outlined text-light-on-surface-variant text-headline-sm" aria-hidden="true">lock</span>
                        <input
                            id="reg-password"
                            type={showPassword ? "text" : "password"}
                            required
                            minLength={8}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Minimal 8 karakter"
                            autoComplete="new-password"
                            className="w-full border-0 p-0 bg-transparent text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                        />
                        <button
                            type="button"
                            id="toggle-reg-password"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                            className="text-light-on-surface-variant hover:text-light-on-surface inline-flex items-center"
                        >
                            <span className="material-symbols-outlined text-headline-sm" id="toggle-reg-icon">
                                {showPassword ? "visibility_off" : "visibility"}
                            </span>
                        </button>
                    </div>
                </div>

                <button
                    data-component-id="button-primary"
                    data-component-type="button"
                    data-component-variant="primary"
                    type="submit"
                    disabled={loading}
                    className="brutal-btn w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md border-2 border-ink bg-brand-yellow text-on-brand-yellow font-label text-label-lg disabled:opacity-60"
                >
                    <span data-design-text-token="label-lg">
                        {loading ? "Mendaftarkan..." : "Daftar & Masuk Dashboard"}
                    </span>
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">rocket_launch</span>
                </button>
            </form>

            <p className="font-body text-body-sm text-light-on-surface-variant text-center" data-design-text-token="body-sm">
                Sudah terdaftar di sistem studio?{" "}
                <Link href="/admin/login" className="font-label text-label-md text-light-on-surface underline decoration-2 underline-offset-4">
                    Masuk sekarang
                </Link>
            </p>
        </div>
    );
};

export default FormRegister;
