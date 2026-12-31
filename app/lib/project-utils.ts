export interface ProjectItem {
  id: string;
  code: string;
  client: string;
  owner?: string;
  city?: string;
  category?: string;
  whatsapp: string;
  packageName: string;
  division: string;
  brief: string;
  pic: string;
  deadline: string;
  value: string;
  status: "brief" | "progress" | "revision" | "done";
}

const PACKAGE_VALUE_MAP: Record<string, string> = {
  "Paket Starter": "Rp 199.000",
  "Paket Tumbuh": "Rp 250.000",
  "Paket Juara": "Rp 699.000",
  Marketplace: "Rp 350.000",
  "Web Katalog": "Rp 1.500.000",
};

export function getDefaultValueForPackage(packageName: string): string {
  return PACKAGE_VALUE_MAP[packageName] ?? "Rp 350.000";
}

export function formatWhatsAppUrl(phone: string, clientName: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 8) return null;

  let normalized = digits;
  if (digits.startsWith("0")) {
    normalized = `62${digits.slice(1)}`;
  } else if (digits.startsWith("8")) {
    normalized = `62${digits}`;
  }

  const text = encodeURIComponent(
    `Halo ${clientName}, kami dari tim UMKREATIV Studio.`
  );
  return `https://wa.me/${normalized}?text=${text}`;
}

export function getClientInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "UK";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}
