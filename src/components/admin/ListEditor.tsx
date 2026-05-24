"use client";

import { Icon } from "@/components/ui/Icon";

export function ListEditor({
  title,
  items,
  onChange,
}: {
  title: string;
  items: string[];
  onChange: (items: string[]) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="label mb-0">{title}</label>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="text-xs font-medium text-brand-700 hover:text-brand-800"
        >
          <Icon name="Plus" className="mr-1 inline h-3 w-3" /> qator qo'shish
        </button>
      </div>
      <div className="mt-2 space-y-2">
        {items.map((it, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              className="input"
              value={it}
              onChange={(e) => {
                const next = [...items];
                next[i] = e.target.value;
                onChange(next);
              }}
            />
            <button
              type="button"
              onClick={() => onChange(items.filter((_, idx) => idx !== i))}
              className="rounded-lg p-2 text-red-600 hover:bg-red-50"
            >
              <Icon name="Trash2" className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
