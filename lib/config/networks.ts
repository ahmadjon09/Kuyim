// Qo'llab-quvvatlanadigan ijtimoiy tarmoqlar — BITTA config fayli.
// Egasi tasdiqlagach shu ro'yxatni tahrirlang: sayt, demo tekshiruvi va modal avtomatik yangilanadi.
// Hozirgi ro'yxat bot tavsifiga mos taxminiy tanlov; "tasdiqlangan" deb belgilashdan oldin egadan so'rang.

export type NetworkFormat = "video" | "photo" | "carousel";

export type Network = {
  id: string;
  name: string;
  // Havola qaysi domenga tegishli ekanini aniqlash uchun
  domains: string[];
  formats: NetworkFormat[];
  music: boolean;
  circle: boolean;
  // Simple Icons rangini komponentning o'zi oladi
};

export const NETWORKS: Network[] = [
  {
    id: "instagram",
    name: "Instagram",
    domains: ["instagram.com"],
    formats: ["video", "photo", "carousel"],
    music: true,
    circle: true,
  },
  {
    id: "tiktok",
    name: "TikTok",
    domains: ["tiktok.com", "vt.tiktok.com"],
    formats: ["video", "photo"],
    music: true,
    circle: true,
  },
  {
    id: "youtube",
    name: "YouTube",
    domains: ["youtube.com", "youtu.be"],
    formats: ["video"],
    music: true,
    circle: true,
  },
  {
    id: "facebook",
    name: "Facebook",
    domains: ["facebook.com", "fb.watch"],
    formats: ["video", "photo", "carousel"],
    music: false,
    circle: true,
  },
  {
    id: "pinterest",
    name: "Pinterest",
    domains: ["pinterest.com", "pin.it"],
    formats: ["photo", "video"],
    music: false,
    circle: false,
  },
  {
    id: "x",
    name: "X",
    domains: ["x.com", "twitter.com"],
    formats: ["video", "photo"],
    music: false,
    circle: true,
  },
];

export function findNetworkByUrl(url: string): Network | null {
  let host = url.trim().toLowerCase();
  host = host.replace(/^https?:\/\//, "").replace(/^www\./, "").split(/[/?#]/)[0];
  return NETWORKS.find((n) => n.domains.some((d) => host === d || host.endsWith(`.${d}`))) ?? null;
}
