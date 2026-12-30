export interface ProjectItem {
  id: string;
  code: string;
  client: string;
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
