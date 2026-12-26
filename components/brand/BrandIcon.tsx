import {
  siFacebook,
  siInstagram,
  siPinterest,
  siTelegram,
  siTiktok,
  siX,
  siYoutube,
  type SimpleIcon,
} from "simple-icons";

// Simple Icons (CC0) dan brend logotipi — rang va shakl o'zgartirilmaydi.
const ICONS: Record<string, SimpleIcon> = {
  instagram: siInstagram,
  tiktok: siTiktok,
  youtube: siYoutube,
  facebook: siFacebook,
  pinterest: siPinterest,
  x: siX,
  telegram: siTelegram,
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
  if (!icon) return null;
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
