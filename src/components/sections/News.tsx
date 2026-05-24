"use client";

import Link from "next/link";
import { useContent } from "@/lib/content-store";
import { Icon } from "@/components/ui/Icon";
import { EditableText, EditableImage } from "@/components/editor/Editable";
import { formatDate } from "@/lib/utils";

export function News({ limit = 3 }: { limit?: number }) {
  const { content } = useContent();
  const items = content.news.slice(0, limit);
  return (
    <section className="section">
      <div className="container">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <span className="chip">
              <Icon name="Newspaper" className="h-3.5 w-3.5" /> Yangiliklar
            </span>
            <h2 className="section-title mt-4">Texnikumdagi so'nggi voqealar</h2>
            <p className="mt-3 text-base text-brand-700/80">
              Bizning eng so'nggi tadbirlar, yutuqlar va e'lonlardan xabardor bo'ling.
            </p>
          </div>
          <Link href="/news" className="btn-secondary">
            Barcha yangiliklar
            <Icon name="ArrowUpRight" className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((n, i) => (
            <article key={n.id} className="card group overflow-hidden p-0 hover:-translate-y-1">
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
                      <Icon name="Eye" className="h-3.5 w-3.5" />
                      {n.views}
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
          ))}
        </div>
      </div>
    </section>
  );
}
