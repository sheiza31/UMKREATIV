"use client";

interface CategoryFilterProps {
    categories: string[];
    activeCategory: string;
    onSelectCategory: (category: string) => void;
    counts: Record<string, number>;
    totalCount: number;
}

const CategoryFilter = ({
    categories,
    activeCategory,
    onSelectCategory,
    counts,
    totalCount,
}: CategoryFilterProps) => {
    return (
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm" role="tablist" aria-label="Filter kategori klien UMKM">
                <button
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === "Semua"}
                    onClick={() => onSelectCategory("Semua")}
                    className={`px-3 py-1 rounded-full border-2 border-ink font-label text-label-sm cursor-pointer transition-colors duration-state-change ${
                        activeCategory === "Semua"
                            ? "brutal-badge bg-brand-yellow text-on-brand-yellow"
                            : "bg-light-surface text-light-on-surface hover:bg-yellow-tint"
                    }`}
                >
                    <span data-design-text-token="label-sm">Semua Kategori ({totalCount})</span>
                </button>
                {categories.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                        <button
                            key={category}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => onSelectCategory(category)}
                            className={`px-3 py-1 rounded-full border-2 border-ink font-label text-label-sm cursor-pointer transition-colors duration-state-change ${
                                isActive
                                    ? "brutal-badge bg-brand-yellow text-on-brand-yellow"
                                    : "bg-light-surface text-light-on-surface hover:bg-mint-tint"
                            }`}
                        >
                            <span data-design-text-token="label-sm">
                                {category} ({counts[category] ?? 0})
                            </span>
                        </button>
                    );
                })}
            </div>
            <span className="font-mono text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                Terhubung dengan Tambah Proyek &amp; Antrean
            </span>
        </div>
    );
};

export default CategoryFilter;
