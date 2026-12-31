import type { TeamMemberItem } from "@/app/lib/user-utils";

interface TeamAccessProps {
    members: TeamMemberItem[];
    currentUserEmail: string;
}

const ROLE_BADGE_MAP: Record<string, string> = {
    "Lead Studio": "bg-brand-yellow",
    "Admin Proyek": "bg-brand-mint",
};

const TeamAccess = ({ members, currentUserEmail }: TeamAccessProps) => {
    return (
        <section className="brutal-card p-gutter-lg rounded-lg border-2 border-ink bg-light-surface flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-sm" data-design-text-token="headline-sm">
                    Tim &amp; Akses Admin
                </h2>
                <span className="brutal-badge px-2.5 py-0.5 rounded-full border-2 border-ink bg-mint-tint font-mono text-label-sm" data-design-text-token="label-sm">
                    {members.length} Aktif
                </span>
            </div>
            <div className="divide-y-2 divide-light-outline-variant">
                {members.length === 0 ? (
                    <p className="py-gutter-sm font-body text-body-sm text-light-on-surface-variant">
                        Belum ada data anggota tim.
                    </p>
                ) : (
                    members.map((member) => {
                        const isMe = member.email.toLowerCase() === currentUserEmail.toLowerCase();
                        const badgeClass = ROLE_BADGE_MAP[member.role] ?? "bg-light-surface";
                        return (
                            <div key={member.id} className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                                <div className="flex items-center gap-gutter-sm min-w-0">
                                    <span className="brutal-badge inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-full border-2 border-ink bg-yellow-tint font-label text-label-sm">
                                        {member.initials}
                                    </span>
                                    <div className="flex flex-col min-w-0">
                                        <span className="font-label text-label-md truncate" data-design-text-token="label-md">
                                            {member.name} {isMe && <span className="text-light-on-surface-variant">(Kamu)</span>}
                                        </span>
                                        <span className="font-body text-body-sm text-light-on-surface-variant truncate" data-design-text-token="body-sm">
                                            {member.email} • {member.role}
                                        </span>
                                    </div>
                                </div>
                                <span className={`brutal-badge shrink-0 px-2.5 py-0.5 rounded-full border-2 border-ink ${badgeClass} font-label text-label-sm`} data-design-text-token="label-sm">
                                    {member.role === "Lead Studio" ? "Owner" : "Admin"}
                                </span>
                            </div>
                        );
                    })
                )}
            </div>
        </section>
    );
};

export default TeamAccess;
