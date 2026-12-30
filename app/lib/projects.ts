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

const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: "prj-2411",
    code: "#UMK-2411",
    client: "Warung Mba Yanti",
    owner: "Mba Yanti",
    city: "Jakarta",
    category: "Kuliner",
    whatsapp: "0812-3456-7891",
    packageName: "Paket Starter",
    division: "Branding",
    brief: "Logo warung ayam geprek & 2 template feed promo.",
    pic: "Belum",
    deadline: "5 Jan",
    value: "Rp 199.000",
    status: "brief",
  },
  {
    id: "prj-2410",
    code: "#UMK-2410",
    client: "Gudang Kaos Polos",
    owner: "Mas Bayu",
    city: "Tangerang",
    category: "Fashion",
    whatsapp: "0878-5510-2201",
    packageName: "Marketplace",
    division: "Kemasan & Web",
    brief: "Banner Shopee Payday & infografis bahan katun.",
    pic: "Bima S.",
    deadline: "6 Jan",
    value: "Rp 350.000",
    status: "brief",
  },
  {
    id: "prj-2409",
    code: "#UMK-2409",
    client: "Kopi Sabang",
    owner: "Pak Hendra",
    city: "Bandung",
    category: "Kuliner",
    whatsapp: "0812-2211-8890",
    packageName: "Paket Juara",
    division: "Branding",
    brief: "Rebranding kedai & kemasan biji kopi 250gr.",
    pic: "Nadia K.",
    deadline: "2 Jan",
    value: "Rp 699.000",
    status: "progress",
  },
  {
    id: "prj-2407",
    code: "#UMK-2407",
    client: "Srikandi Modest",
    owner: "Mbak Tari",
    city: "Jakarta",
    category: "Fashion",
    whatsapp: "0856-7782-1200",
    packageName: "Web Katalog",
    division: "Kemasan & Web",
    brief: "Website mobile-first & tombol direct WhatsApp.",
    pic: "Raka P.",
    deadline: "4 Jan",
    value: "Rp 1.500.000",
    status: "progress",
  },
  {
    id: "prj-2408",
    code: "#UMK-2408",
    client: "Dapur Bu Dewi",
    owner: "Bu Dewi",
    city: "Surabaya",
    category: "Kuliner",
    whatsapp: "0813-9901-4432",
    packageName: "Paket Tumbuh",
    division: "Branding",
    brief: "Perbesar font varian Sambal Cumi di label toples.",
    pic: "Nadia K.",
    deadline: "31 Des",
    value: "Rp 250.000",
    status: "revision",
  },
  {
    id: "prj-2405",
    code: "#UMK-2405",
    client: "Bakmi Mbah Noto",
    owner: "Mbah Noto",
    city: "Solo",
    category: "Kuliner",
    whatsapp: "0813-4567-8902",
    packageName: "Paket Starter",
    division: "Branding",
    brief: "Penyesuaian warna merah-kuning spanduk gerai.",
    pic: "Bima S.",
    deadline: "31 Des",
    value: "Rp 199.000",
    status: "revision",
  },
  {
    id: "prj-2406",
    code: "#UMK-2406",
    client: "Keripik Mas Gareng",
    owner: "Mas Gareng",
    city: "Malang",
    category: "Kuliner",
    whatsapp: "0821-3349-9012",
    packageName: "Desain Kemasan",
    division: "Kemasan & Web",
    brief: "Kemasan standing pouch siap cetak PDF.",
    pic: "Nadia K.",
    deadline: "29 Des",
    value: "Rp 699.000",
    status: "done",
  },
  {
    id: "prj-2404",
    code: "#UMK-2404",
    client: "SkinNara Herb",
    owner: "Mbak Rania",
    city: "Jogja",
    category: "Skincare",
    whatsapp: "0819-4420-3109",
    packageName: "Lunas",
    division: "Sosmed & Reels",
    brief: "12 konten Reels & TikTok FYP bulan Desember.",
    pic: "Bima S.",
    deadline: "27 Des",
    value: "Rp 499.000",
    status: "done",
  },
];

const globalForProjects = globalThis as typeof globalThis & {
  __umkreativProjects?: ProjectItem[];
};

export function getProjectStore(): ProjectItem[] {
  if (!globalForProjects.__umkreativProjects) {
    globalForProjects.__umkreativProjects = [...INITIAL_PROJECTS];
  }
  return globalForProjects.__umkreativProjects;
}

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
