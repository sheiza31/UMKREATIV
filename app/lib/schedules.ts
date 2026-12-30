export type ContentChannel =
  | "TikTok / Reels"
  | "Instagram Feed"
  | "Shopee / Tokped";

export type ScheduleStatus =
  | "Siap Posting"
  | "Butuh Caption"
  | "Terjadwal"
  | "Tayang";

export interface ContentScheduleItem {
  id: string;
  day: string;
  date: string;
  time: string;
  channel: ContentChannel;
  platformBadge: string;
  title: string;
  description: string;
  pic: string;
  status: ScheduleStatus;
  dateBg: string;
  badgeBg: string;
}

const INITIAL_SCHEDULES: ContentScheduleItem[] = [
  {
    id: "sch-1",
    day: "RABU",
    date: "30 Des",
    time: "18:30 WIB",
    channel: "TikTok / Reels",
    platformBadge: "TikTok Reels",
    title: "Dapur Bu Dewi — Video Sambal Cumi Viral",
    description: 'Hook: "Pedasnya bikin nambah nasi 3 piring!"',
    pic: "Bima S.",
    status: "Siap Posting",
    dateBg: "bg-brand-yellow",
    badgeBg: "bg-brand-pink",
  },
  {
    id: "sch-2",
    day: "KAMIS",
    date: "31 Des",
    time: "11:00 WIB",
    channel: "Instagram Feed",
    platformBadge: "IG Carousel",
    title: "Kopi Sabang — Promo Tahun Baru Beli 2 Gratis 1",
    description: "6 slide promo cabang Bandung",
    pic: "Nadia K.",
    status: "Butuh Caption",
    dateBg: "bg-mint-tint",
    badgeBg: "bg-brand-mint",
  },
  {
    id: "sch-3",
    day: "JUMAT",
    date: "1 Jan",
    time: "09:00 WIB",
    channel: "Shopee / Tokped",
    platformBadge: "Shopee Banner",
    title: "Gudang Kaos Polos — Kampanye Awal Tahun",
    description: "Banner utama toko & 4 foto variasi warna",
    pic: "Bima S.",
    status: "Terjadwal",
    dateBg: "bg-pink-tint",
    badgeBg: "bg-yellow-tint",
  },
  {
    id: "sch-4",
    day: "SABTU",
    date: "2 Jan",
    time: "19:00 WIB",
    channel: "TikTok / Reels",
    platformBadge: "IG Reels",
    title: "Srikandi Modest — Lookbook Koleksi Terbaru",
    description: "Cuplikan editorial studio & link katalog web",
    pic: "Raka P.",
    status: "Siap Posting",
    dateBg: "bg-yellow-tint",
    badgeBg: "bg-brand-pink",
  },
];

const globalForSchedules = globalThis as typeof globalThis & {
  __umkreativSchedules?: ContentScheduleItem[];
};

export function getScheduleStore(): ContentScheduleItem[] {
  if (!globalForSchedules.__umkreativSchedules) {
    globalForSchedules.__umkreativSchedules = [...INITIAL_SCHEDULES];
  }
  return globalForSchedules.__umkreativSchedules;
}

export const CHANNEL_STYLE_MAP: Record<
  ContentChannel,
  { dateBg: string; badgeBg: string; defaultBadge: string }
> = {
  "TikTok / Reels": {
    dateBg: "bg-brand-yellow",
    badgeBg: "bg-brand-pink",
    defaultBadge: "TikTok Reels",
  },
  "Instagram Feed": {
    dateBg: "bg-mint-tint",
    badgeBg: "bg-brand-mint",
    defaultBadge: "IG Carousel",
  },
  "Shopee / Tokped": {
    dateBg: "bg-pink-tint",
    badgeBg: "bg-yellow-tint",
    defaultBadge: "Shopee Banner",
  },
};
