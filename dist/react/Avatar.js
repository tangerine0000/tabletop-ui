import { jsx as _jsx } from "react/jsx-runtime";
import { getAvatar, playerColor } from "../assets/avatars";
export function Avatar({ avatarId, seatIndex = 0, color, size = "md", out = false, label, className = "", }) {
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
    return (_jsx("span", { className: classes, style: { "--c": ringColor }, "aria-label": label ?? def.nameVi, title: label ?? def.nameVi, children: _jsx("span", { className: "ui-avatar-fig", dangerouslySetInnerHTML: { __html: def.svg } }) }));
}
//# sourceMappingURL=Avatar.js.map