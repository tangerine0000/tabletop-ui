import { jsx as _jsx } from "react/jsx-runtime";
import { useCallback, } from "react";
export function useRovingTabs(keys, activeKey, onChange) {
    const onKeyDown = useCallback((e) => {
        const idx = keys.indexOf(activeKey);
        if (idx === -1 || keys.length === 0)
            return;
        let nextIdx = null;
        if (e.key === "ArrowRight")
            nextIdx = (idx + 1) % keys.length;
        else if (e.key === "ArrowLeft")
            nextIdx = (idx - 1 + keys.length) % keys.length;
        else if (e.key === "Home")
            nextIdx = 0;
        else if (e.key === "End")
            nextIdx = keys.length - 1;
        if (nextIdx === null)
            return;
        e.preventDefault();
        const nextKey = keys[nextIdx];
        onChange(nextKey);
        const tablist = e.currentTarget.closest('[role="tablist"]');
        const nextTab = tablist?.querySelectorAll('[role="tab"]')[nextIdx];
        nextTab?.focus();
    }, [keys, activeKey, onChange]);
    return { onKeyDown };
}
export function Tabs({ size = "md", className = "", children, ...rest }) {
    const classes = ["ui-tabs", size === "sm" ? "ui-sm" : "", className].filter(Boolean).join(" ");
    return (_jsx("div", { role: "tablist", className: classes, ...rest, children: children }));
}
export function Tab({ selected = false, className = "", type = "button", children, ...rest }) {
    const classes = ["ui-tab", className].filter(Boolean).join(" ");
    return (_jsx("button", { type: type, role: "tab", "aria-selected": selected, className: classes, ...rest, children: children }));
}
//# sourceMappingURL=Tabs.js.map