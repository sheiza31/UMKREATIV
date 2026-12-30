"use client"
import Link from "next/link"
const Header = () => {
    return (
        <>
            <header className="flex items-center justify-between gap-gutter-md">
                <Link href="#" className="inline-flex items-center gap-gutter-sm">
                    <span className="brutal-badge inline-flex items-center justify-center w-9 h-9 rounded-md border-2 border-ink bg-brand-yellow text-on-brand-yellow">
                        <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">storefront</span>
                    </span>
                    <span className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">UMKREATIV</span>
                    <span className="brutal-badge inline-flex items-center px-2.5 py-0.5 rounded-full border-2 border-ink bg-brand-mint text-on-brand-mint font-label text-label-sm" data-design-text-token="label-sm">STUDIO</span>
                </Link>
                <Link href="/admin/login" className="font-label text-label-md text-light-on-surface underline decoration-2 underline-offset-4 hover:text-light-on-surface-variant" data-design-text-token="label-md">
                    Sudah Punya Akun? Masuk
                </Link>
            </header>
        </>
    )
}

export default Header