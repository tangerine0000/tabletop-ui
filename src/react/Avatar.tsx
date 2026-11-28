import type { CSSProperties } from "react";
import { getAvatar, playerColor } from "../assets/avatars";

export interface AvatarProps {
  avatarId?: string;
  seatIndex?: number;
  color?: string;
  size?: "sm" | "md" | "lg";
  out?: boolean;
  label?: string;
  className?: string;
}

export function Avatar({
  avatarId,
  seatIndex = 0,
  color,
  size = "md",
  out = false,
  label,
  className = "",
}: AvatarProps) {
  const def = getAvatar(avatarId, seatIndex);
  const ringColor = color ?? playerColor(seatIndex);
  const classes = [
    "ui-avatar",
    size !== "md" ? `ui-${size}` : "",
    out ? "ui-avatar--out" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      className={classes}
      style={{ "--c": ringColor } as CSSProperties}
      aria-label={label ?? def.nameVi}
      title={label ?? def.nameVi}
    >
      <span className="ui-avatar-fig" dangerouslySetInnerHTML={{ __html: def.svg }} />
    </span>
  );
}
