export type Division = "admin" | "branding" | "sosmed" | "web";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  password: string;
  division: Division;
  whatsapp: string;
  role: string;
  initials: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  division: Division;
  role: string;
  initials: string;
}

export const SESSION_COOKIE_NAME = "umkreativ_session";

const DIVISION_ROLE_MAP: Record<Division, string> = {
  admin: "Admin Proyek",
  branding: "Desainer Branding",
  sosmed: "Kreator Konten",
  web: "Web & Marketplace",
};

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "UK";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function getRoleLabel(division: Division): string {
  return DIVISION_ROLE_MAP[division] ?? "Tim Studio";
}

const globalForUsers = globalThis as typeof globalThis & {
  __umkreativUsers?: Map<string, UserRecord>;
};

function getUserStore(): Map<string, UserRecord> {
  if (!globalForUsers.__umkreativUsers) {
    const store = new Map<string, UserRecord>();
    store.set("raka@umkreativ.id", {
      id: "usr-1",
      name: "Raka Pratama",
      email: "raka@umkreativ.id",
      password: "satset2026",
      division: "admin",
      whatsapp: "081234567890",
      role: "Lead Studio",
      initials: "RP",
    });
    globalForUsers.__umkreativUsers = store;
  }
  return globalForUsers.__umkreativUsers;
}

export function findUserByEmail(email: string): UserRecord | undefined {
  return getUserStore().get(email.trim().toLowerCase());
}

export function createUser(input: {
  name: string;
  email: string;
  password: string;
  division: Division;
  whatsapp: string;
}): UserRecord {
  const normalizedEmail = input.email.trim().toLowerCase();
  const user: UserRecord = {
    id: `usr-${Date.now()}`,
    name: input.name.trim(),
    email: normalizedEmail,
    password: input.password,
    division: input.division,
    whatsapp: input.whatsapp.trim(),
    role: getRoleLabel(input.division),
    initials: getInitials(input.name),
  };
  getUserStore().set(normalizedEmail, user);
  return user;
}

export function toSessionUser(user: UserRecord): SessionUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    division: user.division,
    role: user.role,
    initials: user.initials,
  };
}

export function encodeSession(user: SessionUser): string {
  return Buffer.from(JSON.stringify(user), "utf8").toString("base64url");
}

export function decodeSession(token: string | undefined): SessionUser | null {
  if (!token) return null;
  try {
    const parsed = JSON.parse(Buffer.from(token, "base64url").toString("utf8"));
    if (
      parsed &&
      typeof parsed.email === "string" &&
      typeof parsed.name === "string"
    ) {
      return parsed as SessionUser;
    }
    return null;
  } catch {
    return null;
  }
}
