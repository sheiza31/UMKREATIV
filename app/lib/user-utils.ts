export interface StudioSettings {
  id: string;
  studioName: string;
  whatsappCs: string;
  branches: string;
  notifyRevisionWa: boolean;
  notifyDeadlineH1: boolean;
}

export interface TeamMemberItem {
  id: string;
  name: string;
  email: string;
  division: string;
  role: string;
  initials: string;
}

export function getUsernameSlug(nameOrEmail: string): string {
  const cleaned = nameOrEmail
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || "admin";
}
