"use client";

import { useEffect, useState } from "react";
import type { ProjectItem } from "@/app/api/projects/route";

interface ColumnConfig {
    key: ProjectItem["status"];
    title: string;
    containerBg: string;
    countBg: string;
    footerClass: string;
}

const COLUMNS: ColumnConfig[] = [
    {
        key: "brief",
        title: "Brief Masuk",
        containerBg: "bg-light-surface",
        countBg: "bg-light-surface-container",
        footerClass: "text-light-on-surface-variant",
    },
    {
        key: "progress",
        title: "Dikerjakan",
        containerBg: "bg-mint-tint",
        countBg: "bg-brand-mint",
        footerClass: "text-light-on-surface-variant",
    },
    {
        key: "revision",
        title: "Menunggu Revisi",
        containerBg: "bg-yellow-tint",
        countBg: "bg-brand-yellow",
        footerClass: "text-warning",
    },
    {
        key: "done",
        title: "Selesai",
        containerBg: "bg-pink-tint",
        countBg: "bg-success-container text-on-success-container",
        footerClass: "text-success",
    },
];

function getPackageBadgeClass(project: ProjectItem): string {
    if (project.packageName === "Urgent") return "bg-brand-pink";
    if (project.packageName === "Lunas") return "bg-success-container text-on-success-container";
    if (project.status === "progress") return "bg-brand-mint";
    if (project.status === "revision") return "bg-brand-yellow";
    if (project.packageName === "Marketplace") return "bg-yellow-tint";
    return "bg-mint-tint";
}

const Kanban = () => {
    const [projects, setProjects] = useState<ProjectItem[]>([]);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    useEffect(() => {
        fetch("/api/projects")
            .then((res) => (res.ok ? res.json() : { projects: [] }))
            .then((data) => {
                if (Array.isArray(data.projects)) {
                    setProjects(data.projects);
                }
            })
            .catch(() => {});

        const handleProjectAdded = (event: Event) => {
            const customEvent = event as CustomEvent<ProjectItem>;
            if (customEvent.detail) {
                setProjects((prev) => [customEvent.detail, ...prev]);
            }
        };

        window.addEventListener("umkreativ:project-added", handleProjectAdded);
        return () => window.removeEventListener("umkreativ:project-added", handleProjectAdded);
    }, []);

    const handleStatusChange = async (id: string, status: ProjectItem["status"]) => {
        setUpdatingId(id);
        try {
            const res = await fetch("/api/projects", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, status }),
            });
            if (res.ok) {
                const data = await res.json();
                const updatedProject: ProjectItem | undefined = data.project;
                setProjects((prev) =>
                    prev.map((item) =>
                        item.id === id ? (updatedProject ?? { ...item, status }) : item
                    )
                );
                if (updatedProject) {
                    window.dispatchEvent(
                        new CustomEvent("umkreativ:project-updated", { detail: updatedProject })
                    );
                }
            }
        } finally {
            setUpdatingId(null);
        }
    };

    const handleDelete = async (id: string) => {
        setDeletingId(id);
        try {
            const res = await fetch(`/api/projects?id=${encodeURIComponent(id)}`, {
                method: "DELETE",
            });
            if (res.ok) {
                setProjects((prev) => prev.filter((item) => item.id !== id));
                window.dispatchEvent(
                    new CustomEvent("umkreativ:project-deleted", { detail: { id } })
                );
            }
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <section aria-label="Papan Progres Proyek" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 items-start gap-gutter-lg">
            {COLUMNS.map((col) => {
                const columnProjects = projects.filter((p) => p.status === col.key);
                return (
                    <div
                        key={col.key}
                        className={`flex flex-col gap-gutter-md p-gutter-md rounded-lg border-2 border-ink ${col.containerBg}`}
                    >
                        <header className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b-2 border-ink">
                            <h2 className="font-headline text-headline-sm" data-design-text-token="headline-sm">
                                {col.title}
                            </h2>
                            <span
                                className={`brutal-badge px-2 py-0.5 rounded-full border-2 border-ink ${col.countBg} font-mono text-label-sm tabular-nums`}
                                data-design-text-token="label-sm"
                            >
                                {columnProjects.length}
                            </span>
                        </header>

                        {columnProjects.length === 0 ? (
                            <p className="font-body text-body-sm text-light-on-surface-variant text-center py-gutter-md">
                                Belum ada proyek di tahap ini.
                            </p>
                        ) : (
                            columnProjects.map((project) => (
                                <article
                                    key={project.id}
                                    className="brutal-card p-gutter-md rounded-md border-2 border-ink bg-light-surface flex flex-col gap-gutter-sm"
                                >
                                    <div className="flex items-center justify-between gap-gutter-xs">
                                        <span className="font-mono text-label-sm text-light-on-surface-variant" data-design-text-token="label-sm">
                                            {project.code}
                                        </span>
                                        <div className="flex items-center gap-gutter-xs">
                                            <span
                                                className={`px-2 py-0.5 rounded-full border-2 border-ink ${getPackageBadgeClass(project)} font-label text-label-sm`}
                                                data-design-text-token="label-sm"
                                            >
                                                {project.packageName}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(project.id)}
                                                disabled={deletingId === project.id}
                                                aria-label={`Hapus proyek ${project.client}`}
                                                title="Hapus proyek"
                                                className="inline-flex items-center justify-center w-7 h-7 rounded-md border-2 border-ink bg-light-surface hover:bg-pink-tint text-light-on-surface disabled:opacity-50 cursor-pointer"
                                            >
                                                <span className="material-symbols-outlined text-body-md" aria-hidden="true">delete</span>
                                            </button>
                                        </div>
                                    </div>
                                    <h3 className="font-headline text-headline-sm" data-design-text-token="headline-sm">
                                        {project.client}
                                    </h3>
                                    <p className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
                                        {project.brief}
                                    </p>

                                    <label className="flex flex-col gap-1 pt-gutter-xs">
                                        <span className="font-label text-label-sm text-light-on-surface-variant">
                                            Status Pengerjaan
                                        </span>
                                        <select
                                            value={project.status}
                                            disabled={updatingId === project.id}
                                            onChange={(e) =>
                                                handleStatusChange(
                                                    project.id,
                                                    e.target.value as ProjectItem["status"]
                                                )
                                            }
                                            aria-label={`Ubah status proyek ${project.client}`}
                                            className="brutal-input w-full px-gutter-sm py-1.5 rounded-md border-2 border-ink bg-light-surface text-light-on-surface font-label text-label-sm focus:outline-none focus:ring-0 disabled:opacity-60 cursor-pointer"
                                        >
                                            {COLUMNS.map((option) => (
                                                <option key={option.key} value={option.key}>
                                                    {option.title}
                                                </option>
                                            ))}
                                        </select>
                                    </label>

                                    <footer className={`pt-gutter-xs flex items-center justify-between font-body text-body-sm ${col.footerClass}`}>
                                        <span data-design-text-token="body-sm">PIC: {project.pic}</span>
                                        <span className="font-mono" data-design-text-token="body-sm">{project.deadline}</span>
                                    </footer>
                                </article>
                            ))
                        )}
                    </div>
                );
            })}
        </section>
    );
};

export default Kanban;
