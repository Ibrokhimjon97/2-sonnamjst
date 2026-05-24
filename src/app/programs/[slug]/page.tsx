"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { useContent } from "@/lib/content-store";
import { PageHeader } from "@/components/ui/PageHeader";
import { EditableText, EditableImage } from "@/components/editor/Editable";
import { Icon } from "@/components/ui/Icon";

export default function ProgramDetail() {
  const params = useParams<{ slug: string }>();
  const { content } = useContent();
  const idx = content.programs.findIndex((p) => p.slug === params?.slug);
  if (idx === -1) {
    return (
      <div className="container py-32 text-center">
        <h1 className="text-2xl font-bold">Yo'nalish topilmadi</h1>
        <Link href="/programs" className="btn-primary mt-6 inline-flex">
          Yo'nalishlarga qaytish
        </Link>
      </div>
    );
  }
  const p = content.programs[idx];

  return (
    <div>
      <PageHeader
        badge="Yo'nalish"
        title={<EditableText path={`programs[${idx}].title`} />}
        subtitle={
          <EditableText path={`programs[${idx}].shortDescription`} multiline />
        }
        breadcrumbs={[
          { label: "Yo'nalishlar", href: "/programs" },
          { label: p.title },
        ]}
      />

      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <div className="aspect-[16/9] overflow-hidden rounded-3xl ring-1 ring-brand-100">
              <EditableImage
                path={`programs[${idx}].image`}
                alt={p.title}
                imgClassName="h-full w-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-brand-900">
                Yo'nalish haqida
              </h2>
              <p className="mt-3 text-brand-700/80">
                <EditableText path={`programs[${idx}].description`} multiline />
              </p>
            </div>

            <div>
              <h3 className="font-display text-xl font-semibold text-brand-900">
                Asosiy kompetensiyalar
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {p.features.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-2xl bg-brand-50/60 p-4"
                  >
                    <Icon
                      name="CheckCircle2"
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600"
                    />
                    <span className="text-sm text-brand-800">
                      <EditableText path={`programs[${idx}].features[${i}]`} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xl font-semibold text-brand-900">
                Karyera imkoniyatlari
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.careers.map((c, i) => (
                  <span
                    key={i}
                    className="rounded-full bg-white px-4 py-2 text-sm text-brand-800 ring-1 ring-brand-100 shadow-soft"
                  >
                    <EditableText path={`programs[${idx}].careers[${i}]`} />
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 h-fit">
            <div className="card space-y-4">
              <h3 className="font-display text-lg font-semibold text-brand-900">
                Asosiy ma'lumotlar
              </h3>
              <div className="space-y-3 divide-y divide-brand-100 text-sm">
                <div className="flex items-center justify-between pb-3">
                  <span className="text-brand-700/70">Davomiyligi</span>
                  <span className="font-semibold">
                    <EditableText path={`programs[${idx}].duration`} />
                  </span>
                </div>
                <div className="flex items-center justify-between pt-3 pb-3">
                  <span className="text-brand-700/70">Til</span>
                  <span className="font-semibold">
                    <EditableText path={`programs[${idx}].language`} />
                  </span>
                </div>
                <div className="flex items-center justify-between pt-3 pb-3">
                  <span className="text-brand-700/70">Talabalar</span>
                  <span className="font-semibold">
                    <EditableText path={`programs[${idx}].studentsCount`} />
                  </span>
                </div>
                <div className="pt-3">
                  <Link href="/admissions" className="btn-primary w-full">
                    Hujjat topshirish
                    <Icon name="ArrowRight" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
