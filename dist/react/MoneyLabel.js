import { jsxs as _jsxs } from "react/jsx-runtime";
export function MoneyLabel({ amount, currency = "đ", tone = "default", locale = "vi-VN", className = "", ...rest }) {
    const formatted = Math.abs(amount).toLocaleString(locale);
    const sign = tone === "plus" ? "+" : tone === "minus" ? "−" : amount < 0 ? "−" : "";
    const classes = [
        "ui-money",
        tone === "plus" ? "ui-money--plus" : "",
        tone === "minus" ? "ui-money--minus" : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");
    return (_jsxs("span", { className: classes, ...rest, children: [sign, formatted, currency] }));
}
//# sourceMappingURL=MoneyLabel.js.map