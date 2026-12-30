"use client";

import type { ContentChannel } from "@/app/lib/schedules";

export type ChannelFilter = "Semua Kanal" | ContentChannel;

interface WeekPlatformProps {
    activeChannel: ChannelFilter;
    onSelectChannel: (channel: ChannelFilter) => void;
    counts: Record<string, number>;
    totalCount: number;
    onOpenAddModal: () => void;
}

const CHANNEL_OPTIONS: ChannelFilter[] = [
    "Semua Kanal",
    "TikTok / Reels",
    "Instagram Feed",
    "Shopee / Tokped",
];

const WeekPlatform = ({
    activeChannel,
    onSelectChannel,
    counts,
    totalCount,
    onOpenAddModal,
}: WeekPlatformProps) => {
    return (
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm" role="tablist" aria-label="Filter kanal konten">
                {CHANNEL_OPTIONS.map((channel) => {
                    const isActive = activeChannel === channel;
                    const count = channel === "Semua Kanal" ? totalCount : (counts[channel] ?? 0);
                    return (
                        <button
                            key={channel}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => onSelectChannel(channel)}
                            className={`px-3 py-1 rounded-full border-2 border-ink font-label text-label-sm cursor-pointer transition-colors duration-state-change ${
                                isActive
                                    ? "brutal-badge bg-brand-yellow text-on-brand-yellow"
                                    : "bg-light-surface text-light-on-surface hover:bg-mint-tint"
                            }`}
                        >
                            <span data-design-text-token="label-sm">
                                {channel} ({count})
                            </span>
                        </button>
                    );
                })}
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
                <div className="brutal-badge inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-md border-2 border-ink bg-light-surface font-mono text-label-sm" data-design-text-token="label-sm">
                    <span>29 Des 2026 – 4 Jan 2027</span>
                </div>
                <button
                    type="button"
                    onClick={onOpenAddModal}
                    className="brutal-btn inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded-md border-2 border-ink bg-brand-mint text-on-brand-mint font-label text-label-sm cursor-pointer"
                >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">add</span>
                    <span>Tambah Jadwal</span>
                </button>
            </div>
        </div>
    );
};

export default WeekPlatform;
