import { LayoutGrid, List } from "lucide-react";

export default function ViewToggle({ view, onChange }) {
  const btn = (key, Icon, label) => (
    <button
      onClick={() => onChange?.(key)}
      aria-label={label}
      aria-pressed={view === key}
      className={`grid size-9 place-items-center rounded-lg cursor-pointer transition-colors ${view === key ? "bg-primary text-white" : "text-muted"}`}
    >
      <Icon size={18} />
    </button>
  );
  return <div className="inline-flex gap-1 rounded-xl border border-line bg-card p-1">{btn("grid", LayoutGrid, "عرض شبكي")}{btn("list", List, "عرض قائمة")}</div>;
}
