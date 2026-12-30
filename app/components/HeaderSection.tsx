"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
    { href: "#layanan", label: "Layanan" },
    { href: "#portofolio", label: "Portofolio" },
    { href: "#cara-kerja", label: "Cara Kerja" },
    { href: "#harga", label: "Harga" },
    { href: "#faq", label: "FAQ" },
];

const HeaderSection = () => {
    const [activeHref, setActiveHref] = useState("#layanan");
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-md border-b-[2.5px] border-[#111111]">
            <div className="h-20 max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between gap-4">
                <Link
                    href="#"
                    onClick={() => {
                        setActiveHref("#layanan");
                        setMobileOpen(false);
                    }}
                    className="flex items-center gap-2.5 group shrink-0"
                >
                    <Image
                        src="/logo.svg"
                        alt="UMKREATIV Logo"
                        width={36}
                        height={36}
                        className="h-9 w-9 object-contain transition-transform group-hover:scale-105 group-hover:-rotate-3"
                        priority
                    />
                    <span className="font-headline-sm text-xl font-extrabold tracking-tight text-on-surface">
                        UMKREATIV
                    </span>
                    <span className="hidden lg:inline-block px-2 py-0.5 rounded-full border-[1.5px] border-[#111111] bg-secondary-container text-on-secondary-fixed text-[10px] font-extrabold uppercase shadow-[1.5px_1.5px_0px_#111111]">
                        Studio
                    </span>
                </Link>

                <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-1.5 lg:gap-2">
                    {NAV_LINKS.map((link) => {
                        const isActive = activeHref === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setActiveHref(link.href)}
                                className={
                                    isActive
                                        ? "px-3 py-1.5 rounded-xl border-[2px] border-[#111111] bg-secondary-container text-on-secondary-fixed font-extrabold text-sm shadow-[2px_2px_0px_#111111] transition-all"
                                        : "px-3 py-1.5 rounded-xl border-[2px] border-transparent text-on-surface-variant font-bold text-sm hover:border-[#111111] hover:bg-surface-container hover:text-on-surface transition-all"
                                }
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-2.5 shrink-0">
                    <Link
                        href="/admin/login"
                        className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-white text-on-surface text-xs lg:text-sm font-extrabold uppercase tracking-wide rounded-xl border-[2px] border-[#111111] shadow-[2px_2px_0px_#111111] hover:-translate-y-0.5 hover:bg-surface-container hover:shadow-[3px_3px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111] transition-all"
                    >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">login</span>
                        <span>Masuk</span>
                    </Link>

                    <Link
                        href="#kontak"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-primary-container text-on-surface font-label-lg text-xs sm:text-sm uppercase tracking-wide rounded-xl border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#111111] transition-all font-extrabold"
                    >
                        <span>Ngobrol Yuk</span>
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
                        aria-expanded={mobileOpen}
                        className="md:hidden w-10 h-10 rounded-xl bg-secondary-fixed border-[2px] border-[#111111] flex items-center justify-center shadow-[2px_2px_0px_#111111] active:translate-x-0.5 active:translate-y-0.5 cursor-pointer"
                    >
                        <span className="material-symbols-outlined text-on-secondary-fixed text-[22px]" aria-hidden="true">
                            {mobileOpen ? "close" : "menu"}
                        </span>
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <div className="md:hidden border-t-[2.5px] border-[#111111] bg-surface px-4 py-4 flex flex-col gap-2 shadow-[0_6px_0px_#111111]">
                    <nav aria-label="Navigasi Mobile" className="flex flex-col gap-2">
                        {NAV_LINKS.map((link) => {
                            const isActive = activeHref === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => {
                                        setActiveHref(link.href);
                                        setMobileOpen(false);
                                    }}
                                    className={
                                        isActive
                                            ? "px-4 py-2.5 rounded-xl border-[2px] border-[#111111] bg-secondary-container text-on-secondary-fixed font-extrabold text-sm shadow-[2px_2px_0px_#111111]"
                                            : "px-4 py-2.5 rounded-xl border-[2px] border-transparent text-on-surface font-bold text-sm hover:border-[#111111] hover:bg-surface-container"
                                    }
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>
                    <Link
                        href="/admin/login"
                        onClick={() => setMobileOpen(false)}
                        className="mt-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border-[2px] border-[#111111] bg-white text-on-surface font-extrabold text-sm uppercase shadow-[2px_2px_0px_#111111]"
                    >
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">login</span>
                        <span>Masuk Admin Studio</span>
                    </Link>
                </div>
            )}
        </header>
    );
};

export default HeaderSection;
