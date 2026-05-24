"use client";

import Link from "next/link";
import { useContent } from "@/lib/content-store";
import { PageHeader } from "@/components/ui/PageHeader";
import { EditableText, EditableImage } from "@/components/editor/Editable";
import { Icon } from "@/components/ui/Icon";

export default function AdmissionsPage() {
  const { content } = useContent();
  return (
    <div>
      <PageHeader
        badge="Abituriyentlar uchun"
        title={<EditableText path="admissions.title" />}
        subtitle={<EditableText path="admissions.subtitle" multiline />}
        breadcrumbs={[{ label: "Abituriyentlar" }]}
      />

      <section className="section">
        <div className="container grid items-start gap-10 lg:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-brand-100 shadow-soft">
            <EditableImage
              path="admissions.image"
              alt=""
              imgClassName="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="section-title text-3xl">Qabul jarayoni — 4 qadam</h2>
            <ol className="mt-6 space-y-5">
              {content.admissions.steps.map((s, i) => (
                <li key={s.id} className="flex gap-4">
                  <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-2xl bg-brand-50 font-display text-lg font-bold text-brand-700">
                    <EditableText path={`admissions.steps[${i}].step`} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-brand-900">
                      <EditableText path={`admissions.steps[${i}].title`} />
                    </h3>
                    <p className="mt-1 text-sm text-brand-700/80">
                      <EditableText
                        path={`admissions.steps[${i}].description`}
                        multiline
                      />
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section bg-brand-50/40">
        <div className="container grid gap-8 md:grid-cols-2">
          <div className="card">
            <h3 className="font-display text-xl font-bold text-brand-900">
              Talablar
            </h3>
            <ul className="mt-4 space-y-3">
              {content.admissions.requirements.map((r, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <Icon
                    name="CheckCircle2"
                    className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600"
                  />
                  <EditableText path={`admissions.requirements[${i}]`} />
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3 className="font-display text-xl font-bold text-brand-900">
              Hujjatlar ro'yxati
            </h3>
            <ul className="mt-4 space-y-3">
              {content.admissions.documents.map((d, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <Icon
                    name="FileText"
                    className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600"
                  />
                  <EditableText path={`admissions.documents[${i}]`} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="mb-10 max-w-2xl">
            <span className="chip">
              <Icon name="HelpCircle" className="h-3.5 w-3.5" /> Ko'p so'raladigan savollar
            </span>
            <h2 className="section-title mt-3 text-3xl">
              Abituriyentlar uchun savollar
            </h2>
          </div>
          <div className="space-y-3">
            {content.faq.map((f, i) => (
              <details
                key={f.id}
                className="group rounded-2xl bg-white p-5 ring-1 ring-brand-100 shadow-soft"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-semibold text-brand-900">
                  <EditableText path={`faq[${i}].question`} />
                  <Icon
                    name="Plus"
                    className="h-5 w-5 flex-shrink-0 text-brand-700 transition group-open:rotate-45"
                  />
                </summary>
                <p className="mt-3 text-sm text-brand-700/80">
                  <EditableText path={`faq[${i}].answer`} multiline />
                </p>
              </details>
            ))}
          </div>
          <div className="mt-12 rounded-3xl bg-gradient-to-r from-brand-700 to-brand-600 p-8 text-center text-white sm:p-12">
            <h3 className="font-display text-2xl font-bold">
              Hujjatlarni hozir topshiring
            </h3>
            <p className="mt-2 text-brand-50/80">
              Abituriyent komissiyasi soat 9:00 dan 17:00 gacha qabul qiladi
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn-accent">
                <Icon name="Phone" className="h-4 w-4" /> Bog'lanish
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
