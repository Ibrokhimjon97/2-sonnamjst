"use client";

import { useContent } from "@/lib/content-store";
import { Icon } from "@/components/ui/Icon";
import { EditableText, EditableImage } from "@/components/editor/Editable";

export function Testimonials() {
  const { content } = useContent();
  return (
    <section className="section bg-brand-950 text-white">
      <div className="container">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-brand-100">
            <Icon name="Quote" className="h-3.5 w-3.5" /> Sharhlar
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
            <EditableText path="testimonials.title" />
          </h2>
          <p className="mt-4 text-base text-brand-100/70">
            <EditableText path="testimonials.subtitle" multiline />
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {content.testimonials.items.map((t, i) => (
            <div
              key={t.id}
              className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur"
            >
              <div className="flex items-center gap-1 text-accent-400">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Icon key={idx} name="Star" className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-brand-50/90">
                <EditableText path={`testimonials.items[${i}].quote`} multiline />
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-11 w-11 overflow-hidden rounded-full ring-2 ring-white/20">
                  <EditableImage
                    path={`testimonials.items[${i}].avatar`}
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-display text-sm font-semibold text-white">
                    <EditableText path={`testimonials.items[${i}].name`} />
                  </div>
                  <div className="text-xs text-brand-100/70">
                    <EditableText path={`testimonials.items[${i}].role`} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
