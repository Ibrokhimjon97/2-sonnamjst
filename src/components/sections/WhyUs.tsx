"use client";

import { useContent } from "@/lib/content-store";
import { Icon } from "@/components/ui/Icon";
import { EditableText } from "@/components/editor/Editable";

export function WhyUs() {
  const { content } = useContent();
  return (
    <section className="section">
      <div className="container">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="chip">
            <Icon name="Sparkles" className="h-3.5 w-3.5" /> Nega biz?
          </span>
          <h2 className="section-title mt-4">
            <EditableText path="whyUs.title" />
          </h2>
          <p className="section-subtitle mt-4">
            <EditableText path="whyUs.subtitle" multiline />
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {content.whyUs.items.map((it, i) => (
            <div
              key={it.id}
              className="group card relative overflow-hidden hover:-translate-y-1"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                <Icon name={it.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-brand-900">
                <EditableText path={`whyUs.items[${i}].title`} />
              </h3>
              <p className="mt-2 text-sm text-brand-700/80">
                <EditableText path={`whyUs.items[${i}].description`} multiline />
              </p>
              <div className="absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-brand-50 transition group-hover:scale-150" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
