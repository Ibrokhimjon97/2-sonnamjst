"use client";

import Link from "next/link";
import { useContent } from "@/lib/content-store";
import { Icon } from "@/components/ui/Icon";
import { EditableText, EditableImage } from "@/components/editor/Editable";

export function Programs({ compact = false }: { compact?: boolean }) {
  const { content } = useContent();
  const items = compact ? content.programs.slice(0, 3) : content.programs;

  return (
    <section className="section bg-gradient-to-b from-white to-brand-50/40">
      <div className="container">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <span className="chip">
              <Icon name="GraduationCap" className="h-3.5 w-3.5" /> Yo'nalishlar
            </span>
            <h2 className="section-title mt-4">
              Tibbiyot kasblariga keng qamrovli tayyorgarlik
            </h2>
            <p className="mt-3 text-base text-brand-700/80">
              Har bir yo'nalish — zamonaviy o'quv dasturi, klinik amaliyot va
              malakali pedagoglar bilan ta'minlangan.
            </p>
          </div>
          <Link href="/programs" className="btn-secondary">
            Barcha yo'nalishlar
            <Icon name="ArrowUpRight" className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <article
              key={p.id}
              className="card group overflow-hidden p-0 transition hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <EditableImage
                  path={`programs[${i}].image`}
                  alt={p.title}
                  imgClassName="transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-3 bottom-3 flex items-center gap-2">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/90 text-brand-700 backdrop-blur">
                    <Icon name={p.icon} className="h-4 w-4" />
                  </span>
                  <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-brand-800 backdrop-blur">
                    {p.duration} • {p.language}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-brand-900">
                  <EditableText path={`programs[${i}].title`} />
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-brand-700/80">
                  <EditableText
                    path={`programs[${i}].shortDescription`}
                    multiline
                  />
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs text-brand-700/60">
                    <Icon name="Users" className="mr-1 inline h-3.5 w-3.5" />
                    {p.studentsCount}
                  </span>
                  <Link
                    href={`/programs/${p.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:text-brand-800"
                  >
                    Batafsil
                    <Icon name="ArrowRight" className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
