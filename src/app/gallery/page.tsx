"use client";

import { useState } from "react";
import { useContent } from "@/lib/content-store";
import { PageHeader } from "@/components/ui/PageHeader";
import { EditableImage, EditableText } from "@/components/editor/Editable";
import { Icon } from "@/components/ui/Icon";

export default function GalleryPage() {
  const { content } = useContent();
  const categories = Array.from(new Set(content.gallery.map((g) => g.category)));
  const [active, setActive] = useState("Hammasi");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items =
    active === "Hammasi"
      ? content.gallery
      : content.gallery.filter((g) => g.category === active);

  return (
    <div>
      <PageHeader
        badge="Galereya"
        title="Texnikum hayotidan lavhalar"
        subtitle="Laboratoriyalar, tadbirlar va kundalik faoliyatdan suratlar"
        breadcrumbs={[{ label: "Galereya" }]}
      />

      <section className="section">
        <div className="container">
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {["Hammasi", ...categories].map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active === c
                    ? "bg-brand-600 text-white"
                    : "bg-white text-brand-700 ring-1 ring-brand-100 hover:bg-brand-50"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((g, i) => {
              const realIdx = content.gallery.findIndex((x) => x.id === g.id);
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setLightbox(i)}
                  className="group relative aspect-square overflow-hidden rounded-2xl ring-1 ring-brand-100"
                >
                  <EditableImage
                    path={`gallery[${realIdx}].src`}
                    alt={g.caption}
                    imgClassName="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                  <span className="absolute bottom-3 left-3 right-3 text-left text-xs font-medium text-white opacity-0 transition group-hover:opacity-100">
                    <EditableText path={`gallery[${realIdx}].caption`} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {lightbox !== null && items[lightbox] && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-black/80 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(null);
            }}
          >
            <Icon name="X" className="h-5 w-5" />
          </button>
          <div className="max-h-[85vh] max-w-[92vw]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={items[lightbox].src}
              alt={items[lightbox].caption}
              className="max-h-[85vh] max-w-[92vw] rounded-2xl object-contain"
            />
            <p className="mt-3 text-center text-sm text-white/80">
              {items[lightbox].caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
