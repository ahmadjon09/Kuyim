// Qo'llab-quvvatlanadigan platformalar — BITTA config fayli.
// Ro'yxat bot tavsifidan olindi: maxsus parserlar + o'z serverimizdagi (Cobalt) servislar.
// Yangi platforma qo'shish: shu faylga yozuv qo'shing — sayt lentasi, jadval va demo avtomatik yangilanadi.

export type NetworkFormat = "video" | "photo" | "carousel" | "audio";
export type NetworkGroup = "parser" | "cobalt";

export type Network = {
  id: string;
  name: string;
  group: NetworkGroup;
  // Bosh sahifadagi lentada ko'rsatiladimi (asosiy platformalar)
  featured?: boolean;
  // Havola qaysi domenga tegishli ekanini aniqlash uchun (demo tekshiruvi)
  domains: string[];
  formats: NetworkFormat[];
  music: boolean;
  circle: boolean;
};

export const NETWORKS: Network[] = [
  // Maxsus parserlar
  { id: "instagram", name: "Instagram", group: "parser", featured: true, domains: ["instagram.com"], formats: ["video", "photo", "carousel"], music: true, circle: true },
  { id: "youtube", name: "YouTube", group: "parser", featured: true, domains: ["youtube.com", "youtu.be"], formats: ["video"], music: true, circle: true },
  { id: "soundcloud", name: "SoundCloud", group: "parser", featured: true, domains: ["soundcloud.com"], formats: ["audio"], music: true, circle: false },
  { id: "tiktok", name: "TikTok", group: "cobalt", featured: true, domains: ["tiktok.com", "vt.tiktok.com", "vm.tiktok.com"], formats: ["video"], music: true, circle: true },
  { id: "x", name: "X", group: "parser", featured: true, domains: ["x.com", "twitter.com"], formats: ["video", "photo", "carousel"], music: false, circle: true },
  { id: "facebook", name: "Facebook", group: "parser", featured: true, domains: ["facebook.com", "fb.watch", "fb.com"], formats: ["video", "photo", "carousel"], music: false, circle: true },
  { id: "telegram", name: "Telegram", group: "parser", featured: true, domains: ["t.me", "telegram.me"], formats: ["video", "photo"], music: false, circle: true },
  { id: "pinterest", name: "Pinterest", group: "parser", featured: true, domains: ["pinterest.com", "pin.it"], formats: ["video", "photo"], music: false, circle: false },
  { id: "threads", name: "Threads", group: "parser", domains: ["threads.net"], formats: ["video", "photo", "carousel"], music: false, circle: true },
  { id: "bluesky", name: "Bluesky", group: "parser", domains: ["bsky.app"], formats: ["video", "photo"], music: false, circle: true },
  { id: "mastodon", name: "Mastodon", group: "parser", domains: ["mastodon.social"], formats: ["video", "photo"], music: false, circle: true },
  { id: "tumblr", name: "Tumblr", group: "parser", domains: ["tumblr.com"], formats: ["photo"], music: false, circle: false },
  { id: "reddit", name: "Reddit", group: "parser", domains: ["reddit.com", "redd.it"], formats: ["photo", "carousel"], music: false, circle: false },
  { id: "imgur", name: "Imgur", group: "parser", domains: ["imgur.com"], formats: ["photo", "carousel"], music: false, circle: false },

  // O'z serverimizdagi servislar (Cobalt)
  { id: "dailymotion", name: "Dailymotion", group: "cobalt", domains: ["dailymotion.com", "dai.ly"], formats: ["video"], music: false, circle: true },
  { id: "vimeo", name: "Vimeo", group: "cobalt", domains: ["vimeo.com"], formats: ["video"], music: false, circle: true },
  { id: "twitch", name: "Twitch", group: "cobalt", domains: ["twitch.tv"], formats: ["video"], music: false, circle: true },
  { id: "snapchat", name: "Snapchat", group: "cobalt", domains: ["snapchat.com"], formats: ["video"], music: false, circle: true },
  { id: "bilibili", name: "Bilibili", group: "cobalt", domains: ["bilibili.com", "b23.tv"], formats: ["video"], music: true, circle: true },
  { id: "vk", name: "VK", group: "cobalt", domains: ["vk.com", "vk.ru"], formats: ["video"], music: false, circle: true },
  { id: "ok", name: "OK.ru", group: "cobalt", domains: ["ok.ru", "odnoklassniki.ru"], formats: ["video"], music: false, circle: true },
  { id: "rutube", name: "Rutube", group: "cobalt", domains: ["rutube.ru"], formats: ["video"], music: false, circle: true },
  { id: "newgrounds", name: "Newgrounds", group: "cobalt", domains: ["newgrounds.com"], formats: ["video"], music: false, circle: true },
  { id: "streamable", name: "Streamable", group: "cobalt", domains: ["streamable.com"], formats: ["video"], music: false, circle: true },
  { id: "loom", name: "Loom", group: "cobalt", domains: ["loom.com"], formats: ["video"], music: false, circle: true },
];

export function findNetworkByUrl(url: string): Network | null {
  let host = url.trim().toLowerCase();
  host = host.replace(/^https?:\/\//, "").replace(/^www\./, "").split(/[/?#]/)[0];
  return NETWORKS.find((n) => n.domains.some((d) => host === d || host.endsWith(`.${d}`))) ?? null;
}
