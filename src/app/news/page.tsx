"use client";

import Link from "next/link";
import { useState } from "react";
import { useContent } from "@/lib/content-store";
import { PageHeader } from "@/components/ui/PageHeader";
import { EditableText, EditableImage } from "@/components/editor/Editable";
import { Icon } from "@/components/ui/Icon";
import { formatDate } from "@/lib/utils";

export default function NewsPage() {
  const { content } = useContent();
  const categories = Array.from(new Set(content.news.map((n) => n.category)));
  const [active, setActive] = useState<string>("Hammasi");

  const items =
    active === "Hammasi"
      ? content.news
      : content.news.filter((n) => n.category === active);

  return (
    <div>
      <PageHeader
        badge="Yangiliklar"
        title="Texnikumdagi voqealar va e'lonlar"
        subtitle="Bizdan oxirgi yangiliklarni kuzatib boring"
        breadcrumbs={[{ label: "Yangiliklar" }]}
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
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((n) => {
              const i = content.news.findIndex((x) => x.id === n.id);
              return (
                <article
                  key={n.id}
                  className="card group overflow-hidden p-0 hover:-translate-y-1"
                >
                  <Link href={`/news/${n.slug}`} className="block">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <EditableImage
                        path={`news[${i}].cover`}
                        alt={n.title}
                        imgClassName="transition duration-700 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-brand-700 backdrop-blur">
                        {n.category}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs text-brand-700/60">
                        <span className="flex items-center gap-1">
                          <Icon name="Calendar" className="h-3.5 w-3.5" />
                          {formatDate(n.date)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Icon name="User" className="h-3.5 w-3.5" />
                          {n.author}
                        </span>
                      </div>
                      <h3 className="mt-3 line-clamp-2 font-display text-lg font-semibold text-brand-900 group-hover:text-brand-700">
                        <EditableText path={`news[${i}].title`} />
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm text-brand-700/80">
                        <EditableText path={`news[${i}].excerpt`} multiline />
                      </p>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
