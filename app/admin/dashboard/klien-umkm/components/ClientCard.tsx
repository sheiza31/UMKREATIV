"use client";

import { useEffect, useState } from "react";
import {
    formatWhatsAppUrl,
    getClientInitials,
    type ProjectItem,
} from "@/app/lib/project-utils";
import CategoryFilter from "./CategoryFilter";

interface ClientCardProps {
    projects: ProjectItem[];
}

const CATEGORIES = ["Kuliner", "Fashion", "Skincare", "Lainnya"];

const CATEGORY_BADGE_MAP: Record<string, string> = {
    Kuliner: "bg-mint-tint",
    Fashion: "bg-pink-tint",
    Skincare: "bg-yellow-tint",
    Lainnya: "bg-light-surface-container",
};

const AVATAR_BG_LIST = [
    "bg-brand-yellow",
    "bg-brand-pink",
    "bg-brand-mint",
    "bg-yellow-tint",
];

const ClientCard = ({ projects }: ClientCardProps) => {
    const [addedItems, setAddedItems] = useState<ProjectItem[]>([]);
    const [deletedIds, setDeletedIds] = useState<string[]>([]);
    const [activeCategory, setActiveCategory] = useState("Semua");

    useEffect(() => {
        const handleProjectAdded = (event: Event) => {
            const customEvent = event as CustomEvent<ProjectItem>;
            if (customEvent.detail) {
                setAddedItems((prev) => [customEvent.detail, ...prev]);
            }
        };

        const handleProjectDeleted = (event: Event) => {
            const customEvent = event as CustomEvent<{ id: string }>;
            if (customEvent.detail?.id) {
                setDeletedIds((prev) => [...prev, customEvent.detail.id]);
            }
        };

        window.addEventListener("umkreativ:project-added", handleProjectAdded);
        window.addEventListener("umkreativ:project-deleted", handleProjectDeleted);
        return () => {
            window.removeEventListener("umkreativ:project-added", handleProjectAdded);
            window.removeEventListener("umkreativ:project-deleted", handleProjectDeleted);
        };
    }, []);

    const allClients = [
        ...addedItems.filter((added) => !projects.some((p) => p.id === added.id)),
        ...projects,
    ].filter((item) => !deletedIds.includes(item.id));

    const counts: Record<string, number> = {};
    for (const item of allClients) {
        const cat = item.category && CATEGORIES.includes(item.category) ? item.category : "Lainnya";
        counts[cat] = (counts[cat] ?? 0) + 1;
    }

    const filteredClients =
        activeCategory === "Semua"
            ? allClients
            : allClients.filter((item) => {
                  const cat =
                      item.category && CATEGORIES.includes(item.category)
                          ? item.category
                          : "Lainnya";
                  return cat === activeCategory;
              });

    return (
        <div className="flex flex-col gap-gutter-lg">
            <CategoryFilter
                categories={CATEGORIES}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
                counts={counts}
                totalCount={allClients.length}
            />

            {filteredClients.length === 0 ? (
                <div className="brutal-card p-gutter-xl rounded-lg border-2 border-ink bg-light-surface text-center">
                    <p className="font-body text-body-md text-light-on-surface-variant">
                        Belum ada klien UMKM pada kategori ini.
                    </p>
                </div>
            ) : (
                <section aria-label="Daftar Klien UMKM" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 items-stretch gap-gutter-lg">
                    {filteredClients.map((item, idx) => {
                        const category =
                            item.category && CATEGORIES.includes(item.category)
                                ? item.category
                                : "Lainnya";
                        const badgeClass = CATEGORY_BADGE_MAP[category] ?? "bg-light-surface-container";
                        const avatarBg = AVATAR_BG_LIST[idx % AVATAR_BG_LIST.length];
                        const waUrl = formatWhatsAppUrl(item.whatsapp ?? "", item.client);
                        const subtitleParts = [item.owner, item.city].filter(Boolean);
                        const subtitle =
                            subtitleParts.length > 0 ? subtitleParts.join(" • ") : `PIC: ${item.pic}`;

                        return (
                            <article
                                key={item.id}
                                data-component-id="card-client"
                                data-component-type="card"
                                data-component-variant="action"
                                className="brutal-card h-full p-gutter-lg rounded-lg border-2 border-ink bg-light-surface flex flex-col justify-between gap-gutter-md"
                            >
                                <header className="flex items-start justify-between gap-gutter-sm">
                                    <div className="flex items-center gap-gutter-sm min-w-0">
                                        <span
                                            className={`brutal-badge inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full border-2 border-ink ${avatarBg} font-label text-label-md`}
                                            data-design-text-token="label-md"
                                        >
                                            {getClientInitials(item.client)}
                                        </span>
                                        <div className="flex flex-col min-w-0">
                                            <h2 className="font-headline text-headline-sm truncate" data-design-text-token="headline-sm">
                                                {item.client}
                                            </h2>
                                            <span className="font-body text-body-sm text-light-on-surface-variant truncate" data-design-text-token="body-sm">
                                                {subtitle}
                                            </span>
                                        </div>
                                    </div>
                                    <span
                                        className={`brutal-badge shrink-0 px-2.5 py-0.5 rounded-full border-2 border-ink ${badgeClass} font-label text-label-sm`}
                                        data-design-text-token="label-sm"
                                    >
                                        {category}
                                    </span>
                                </header>
                                <div className="grid grid-cols-2 gap-gutter-sm p-gutter-sm rounded-md bg-light-surface-container-low border-2 border-light-outline-variant">
                                    <div className="flex flex-col">
                                        <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Paket Aktif</span>
                                        <span className="font-label text-label-md" data-design-text-token="label-md">{item.packageName}</span>
                                    </div>
                                    <div className="flex flex-col text-right">
                                        <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">Total Order</span>
                                        <span className="font-mono text-mono-md tabular-nums" data-design-text-token="mono-md">{item.value}</span>
                                    </div>
                                </div>
                                <footer className="flex items-center justify-between gap-gutter-sm">
                                    <span className="font-mono text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                                        {item.whatsapp || "Belum ada WA"}
                                    </span>
                                    {waUrl ? (
                                        <a
                                            href={waUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="brutal-btn inline-flex items-center gap-1 px-gutter-md py-1.5 rounded-md border-2 border-ink bg-brand-mint text-on-brand-mint font-label text-label-sm"
                                        >
                                            <span data-design-text-token="label-sm">Chat WA</span>
                                        </a>
                                    ) : (
                                        <span className="px-gutter-md py-1.5 rounded-md border-2 border-light-outline-variant bg-light-surface-container text-light-on-surface-variant font-label text-label-sm">
                                            WA Kosong
                                        </span>
                                    )}
                                </footer>
                            </article>
                        );
                    })}
                </section>
            )}
        </div>
    );
};

export default ClientCard;
