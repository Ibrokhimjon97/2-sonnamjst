"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useContent } from "@/lib/content-store";
import { PageHeader } from "@/components/ui/PageHeader";
import { EditableText, EditableImage } from "@/components/editor/Editable";
import { Icon } from "@/components/ui/Icon";
import { formatDate } from "@/lib/utils";

export default function NewsDetail() {
  const params = useParams<{ slug: string }>();
  const { content } = useContent();
  const idx = content.news.findIndex((n) => n.slug === params?.slug);
  if (idx === -1) {
    return (
      <div className="container py-32 text-center">
        <h1 className="text-2xl font-bold">Yangilik topilmadi</h1>
        <Link href="/news" className="btn-primary mt-6 inline-flex">
          Yangiliklarga qaytish
        </Link>
      </div>
    );
  }
  const n = content.news[idx];
  const related = content.news.filter((x) => x.id !== n.id).slice(0, 3);

  return (
    <div>
      <PageHeader
        badge={n.category}
        title={<EditableText path={`news[${idx}].title`} />}
        subtitle={
          <span className="flex items-center gap-3 text-sm">
            <Icon name="Calendar" className="h-4 w-4" /> {formatDate(n.date)}
            <span className="text-brand-700/40">•</span>
            <Icon name="User" className="h-4 w-4" /> {n.author}
            <span className="text-brand-700/40">•</span>
            <Icon name="Eye" className="h-4 w-4" /> {n.views}
          </span>
        }
        breadcrumbs={[
          { label: "Yangiliklar", href: "/news" },
          { label: n.title },
        ]}
      />

      <section className="section">
        <div className="container max-w-4xl space-y-8">
          <div className="aspect-[16/9] overflow-hidden rounded-3xl ring-1 ring-brand-100">
            <EditableImage
              path={`news[${idx}].cover`}
              alt={n.title}
              imgClassName="h-full w-full object-cover"
            />
          </div>
          <div className="prose prose-brand max-w-none text-brand-800">
            <p className="text-lg leading-relaxed">
              <EditableText path={`news[${idx}].body`} multiline />
            </p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-brand-50/40">
          <div className="container">
            <h2 className="section-title mb-8 text-2xl">Boshqa yangiliklar</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/news/${r.slug}`}
                  className="card group overflow-hidden p-0 hover:-translate-y-1"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={r.cover}
                      alt={r.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs text-brand-700/60">
                      {formatDate(r.date)}
                    </span>
                    <h3 className="mt-2 line-clamp-2 font-display text-base font-semibold text-brand-900">
                      {r.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
