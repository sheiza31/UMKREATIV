"use client";

import { useEffect, useState } from "react";
import type { ProjectItem } from "@/app/lib/projects";

type FilterStatus = "all" | ProjectItem["status"];

interface WorkSpaceProps {
    projects: ProjectItem[];
}

const FILTER_OPTIONS: { key: FilterStatus; label: string; hoverClass: string }[] = [
    { key: "all", label: "Semua", hoverClass: "hover:bg-yellow-tint" },
    { key: "progress", label: "Dikerjakan", hoverClass: "hover:bg-mint-tint" },
    { key: "revision", label: "Revisi", hoverClass: "hover:bg-yellow-tint" },
    { key: "done", label: "Selesai", hoverClass: "hover:bg-success-container" },
];

const STATUS_BADGE_MAP: Record<
    ProjectItem["status"],
    { label: string; className: string }
> = {
    brief: {
        label: "Brief Masuk",
        className: "bg-light-surface-container text-light-on-surface",
    },
    progress: {
        label: "Dikerjakan",
        className: "bg-brand-mint text-on-brand-mint",
    },
    revision: {
        label: "Menunggu Revisi",
        className: "bg-brand-yellow text-on-brand-yellow",
    },
    done: {
        label: "Selesai",
        className: "bg-success-container text-on-success-container",
    },
};

const WorkSpace = ({ projects }: WorkSpaceProps) => {
    const [addedItems, setAddedItems] = useState<ProjectItem[]>([]);
    const [activeFilter, setActiveFilter] = useState<FilterStatus>("all");

    useEffect(() => {
        const handleProjectAdded = (event: Event) => {
            const customEvent = event as CustomEvent<ProjectItem>;
            if (customEvent.detail) {
                setAddedItems((prev) => [customEvent.detail, ...prev]);
            }
        };

        window.addEventListener("umkreativ:project-added", handleProjectAdded);
        return () => window.removeEventListener("umkreativ:project-added", handleProjectAdded);
    }, []);

    const items = [
        ...addedItems.filter((added) => !projects.some((p) => p.id === added.id)),
        ...projects,
    ];

    const filteredProjects =
        activeFilter === "all"
            ? items
            : items.filter((project) => project.status === activeFilter);

    return (
        <section className="grid grid-cols-1 xl:grid-cols-12 items-start gap-gutter-lg">
            <div className="xl:col-span-8 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                    <h2 className="font-headline text-headline-sm text-light-on-surface" data-design-text-token="headline-sm">
                        Antrean Proyek UMKM
                    </h2>
                    <div className="flex flex-wrap items-center gap-gutter-sm" role="tablist" aria-label="Filter status proyek">
                        {FILTER_OPTIONS.map((option) => {
                            const isActive = activeFilter === option.key;
                            return (
                                <button
                                    key={option.key}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveFilter(option.key)}
                                    className={`filter-chip px-3 py-1 rounded-full border-2 border-ink font-label text-label-sm cursor-pointer transition-colors duration-state-change ${
                                        isActive
                                            ? "brutal-badge bg-brand-yellow text-on-brand-yellow"
                                            : `bg-light-surface text-light-on-surface ${option.hoverClass}`
                                    }`}
                                >
                                    <span data-design-text-token="label-sm">{option.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div data-component-id="table-standard" data-component-type="table" data-component-variant="standard" className="brutal-card w-full overflow-x-auto rounded-lg border-2 border-ink bg-light-surface">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-light-surface-container-low border-b-2 border-ink">
                            <tr>
                                <th scope="col" className="px-gutter-lg py-3.5 font-label text-label-md text-light-on-surface">
                                    <span data-design-text-token="label-md">Klien UMKM</span>
                                </th>
                                <th scope="col" className="px-gutter-lg py-3.5 font-label text-label-md text-light-on-surface">
                                    <span data-design-text-token="label-md">Paket Layanan</span>
                                </th>
                                <th scope="col" className="px-gutter-lg py-3.5 font-label text-label-md text-light-on-surface">
                                    <span data-design-text-token="label-md">Status</span>
                                </th>
                                <th scope="col" className="px-gutter-lg py-3.5 font-label text-label-md text-light-on-surface text-right">
                                    <span data-design-text-token="label-md">Nilai</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody id="projects-tbody" className="divide-y-2 divide-light-outline-variant">
                            {filteredProjects.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-gutter-lg py-8 text-center font-body text-body-md text-light-on-surface-variant">
                                        Belum ada proyek dengan status ini.
                                    </td>
                                </tr>
                            ) : (
                                filteredProjects.map((project) => {
                                    const badge = STATUS_BADGE_MAP[project.status];
                                    return (
                                        <tr
                                            key={project.id}
                                            data-status={badge.label}
                                            className="hover:bg-yellow-tint transition-colors duration-state-change"
                                        >
                                            <td className="px-gutter-lg py-4">
                                                <div className="flex flex-col">
                                                    <span className="font-label text-label-md text-light-on-surface" data-design-text-token="label-md">
                                                        {project.client}
                                                    </span>
                                                    <span className="font-mono text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                                                        {project.code} • {project.status === "done" ? `Selesai ${project.deadline}` : `Deadline ${project.deadline}`}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-gutter-lg py-4 font-body text-body-md text-light-on-surface-variant">
                                                <span data-design-text-token="body-md">{project.packageName}</span>
                                            </td>
                                            <td className="px-gutter-lg py-4">
                                                <span
                                                    data-component-id="badge-status"
                                                    data-component-type="badge"
                                                    data-component-variant="status"
                                                    role="status"
                                                    className={`brutal-badge inline-flex items-center px-3 py-1 rounded-full border-2 border-ink ${badge.className} font-label text-label-sm`}
                                                >
                                                    <span data-design-text-token="label-sm">{badge.label}</span>
                                                </span>
                                            </td>
                                            <td className="px-gutter-lg py-4 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                                                <span data-design-text-token="mono-md">{project.value}</span>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <div className="xl:col-span-4 flex flex-col gap-gutter-lg">
                <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-yellow-tint text-on-yellow-tint flex flex-col justify-between gap-gutter-md">
                    <header className="flex items-start justify-between gap-gutter-sm">
                        <div className="flex flex-col gap-gutter-xs">
                            <span className="brutal-badge self-start px-2.5 py-0.5 rounded-full border-2 border-ink bg-brand-pink text-on-brand-pink font-label text-label-sm" data-design-text-token="label-sm">PRIORITAS HARI INI</span>
                            <h3 className="font-headline text-headline-sm" data-design-text-token="headline-sm">Dapur Bu Dewi — Revisi v2</h3>
                        </div>
                    </header>
                    <div>
                        <p className="font-body text-body-md text-light-on-surface text-pretty" data-design-text-token="body-md">
                            Klien minta ukuran font varian Sambal Cumi diperbesar pada label toples anti-minyak sebelum cetak.
                        </p>
                    </div>
                    <footer className="pt-gutter-sm border-t-2 border-ink flex items-center justify-between gap-gutter-sm">
                        <span className="font-mono text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">PIC: Nadia K.</span>
                        <button type="button" className="brutal-btn px-gutter-md py-2 rounded-md border-2 border-ink bg-brand-yellow text-on-brand-yellow font-label text-label-md">
                            <span data-design-text-token="label-md">Cek Preview</span>
                        </button>
                    </footer>
                </article>
                <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-light-surface text-light-on-surface flex flex-col gap-gutter-md">
                    <header className="flex items-center justify-between gap-gutter-sm">
                        <h3 className="font-headline text-headline-sm" data-design-text-token="headline-sm">Kapasitas Tim Desain</h3>
                        <span className="material-symbols-outlined text-headline-md text-ink" aria-hidden="true">palette</span>
                    </header>

                    <div className="flex flex-col gap-gutter-md">
                        <div className="flex flex-col gap-gutter-xs">
                            <div className="flex items-center justify-between">
                                <span className="font-label text-label-md" data-design-text-token="label-md">Tim Branding &amp; Logo</span>
                                <span className="font-mono text-label-sm tabular-nums" data-design-text-token="label-sm">4/5 slot</span>
                            </div>
                            <div className="w-full h-3 rounded-full border-2 border-ink bg-light-surface-container overflow-hidden">
                                <div className="h-full w-4/5 bg-brand-mint"></div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-gutter-xs">
                            <div className="flex items-center justify-between">
                                <span className="font-label text-label-md" data-design-text-token="label-md">Tim Sosmed &amp; Reels</span>
                                <span className="font-mono text-label-sm tabular-nums" data-design-text-token="label-sm">6/6 penuh</span>
                            </div>
                            <div className="w-full h-3 rounded-full border-2 border-ink bg-light-surface-container overflow-hidden">
                                <div className="h-full w-full bg-brand-pink"></div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-gutter-xs">
                            <div className="flex items-center justify-between">
                                <span className="font-label text-label-md" data-design-text-token="label-md">Tim Web &amp; Marketplace</span>
                                <span className="font-mono text-label-sm tabular-nums" data-design-text-token="label-sm">2/4 slot</span>
                            </div>
                            <div className="w-full h-3 rounded-full border-2 border-ink bg-light-surface-container overflow-hidden">
                                <div className="h-full w-1/2 bg-brand-yellow"></div>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    );
};

export default WorkSpace;
