"use client";

import { useContent } from "@/lib/content-store";
import { Icon } from "@/components/ui/Icon";
import { EditableText } from "@/components/editor/Editable";

export function Stats() {
  const { content } = useContent();
  return (
    <section className="relative -mt-8 px-4 sm:px-0">
      <div className="container">
        <div className="grid grid-cols-2 divide-x divide-brand-100 overflow-hidden rounded-3xl bg-white p-2 ring-1 ring-brand-100 shadow-soft md:grid-cols-4">
          {content.stats.map((s, i) => (
            <div key={s.id} className="flex items-center gap-4 px-4 py-5 sm:px-6">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
              <div>
                <div className="font-display text-2xl font-bold text-brand-900 sm:text-3xl">
                  <EditableText path={`stats[${i}].value`} />
                </div>
                <div className="text-xs uppercase tracking-wider text-brand-700/70">
                  <EditableText path={`stats[${i}].label`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
