import { forwardRef } from "react";
import type { ImgHTMLAttributes, ReactNode } from "react";
import "./Avatar.css";

export type AvatarSize = "xs" | "s" | "m" | "l" | "xl";
export type AvatarVariant = "solid" | "ring" | "plain";

export interface AvatarProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "size"> {
  size?: AvatarSize;
  variant?: AvatarVariant;
  initials?: string;
  src?: string;
  alt?: string;
  children?: ReactNode;
}

const SIZE_MAP: Record<AvatarSize, number> = {
  xs: 28,
  s: 36,
  m: 48,
  l: 64,
  xl: 96,
};

const COLORS = ["#A8D5C4", "#F0C4B8", "#C4D4F0", "#F5D5C8", "#D4C4F0", "#C8E0D4"];

function hashColor(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return COLORS[Math.abs(h) % COLORS.length];
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(function Avatar(
  { size = "m", variant = "plain", initials, src, alt = "", className, style, ...rest },
  ref,
) {
  const px = SIZE_MAP[size];
  const bg = initials ? hashColor(initials) : "#E8EFEA";

  const classes = [
    "soft-avatar",
    `soft-avatar--${size}`,
    variant === "ring" && "soft-avatar--ring",
    variant === "solid" && "soft-avatar--solid",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      className={classes}
      style={{ width: px, height: px, background: bg, ...style }}
      data-testid="soft-avatar"
      {...rest}
    >
      {src ? (
        <img src={src} alt={alt} className="soft-avatar__img" />
      ) : initials ? (
        <span className="soft-avatar__initials" style={{ fontSize: px * 0.38 }}>
          {initials.slice(0, 2).toUpperCase()}
        </span>
      ) : null}
    </div>
  );
});
