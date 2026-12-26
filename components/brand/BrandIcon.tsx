import {
  siBilibili,
  siBluesky,
  siDailymotion,
  siFacebook,
  siImgur,
  siInstagram,
  siLoom,
  siMastodon,
  siOdnoklassniki,
  siPinterest,
  siReddit,
  siSnapchat,
  siSoundcloud,
  siTelegram,
  siThreads,
  siTiktok,
  siTumblr,
  siTwitch,
  siVimeo,
  siVk,
  siX,
  siYoutube,
  type SimpleIcon,
} from "simple-icons";

// Simple Icons (CC0) dan brend logotipi — rang va shakl o'zgartirilmaydi.
// Ikonkasi yo'q platformalar (Rutube va h.k.) uchun bosh harfli fallback.
const ICONS: Record<string, SimpleIcon> = {
  instagram: siInstagram,
  tiktok: siTiktok,
  youtube: siYoutube,
  facebook: siFacebook,
  pinterest: siPinterest,
  x: siX,
  telegram: siTelegram,
  soundcloud: siSoundcloud,
  threads: siThreads,
  bluesky: siBluesky,
  mastodon: siMastodon,
  tumblr: siTumblr,
  reddit: siReddit,
  imgur: siImgur,
  dailymotion: siDailymotion,
  vimeo: siVimeo,
  twitch: siTwitch,
  snapchat: siSnapchat,
  bilibili: siBilibili,
  vk: siVk,
  ok: siOdnoklassniki,
  loom: siLoom,
};

export function BrandIcon({
  id,
  className = "h-5 w-5",
  monochrome = false,
}: {
  id: string;
  className?: string;
  monochrome?: boolean;
}) {
  const icon = ICONS[id];
  if (!icon) {
    return (
      <span
        className={`${className} inline-flex shrink-0 items-center justify-center rounded-full bg-ink/10 text-[11px] font-extrabold text-ink`}
        role="img"
        aria-label={id}
      >
        {id.charAt(0).toUpperCase()}
      </span>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      role="img"
      aria-label={icon.title}
      focusable="false"
    >
      <path d={icon.path} fill={monochrome ? "currentColor" : `#${icon.hex}`} />
    </svg>
  );
}
