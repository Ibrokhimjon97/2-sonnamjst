"use client";

import Link from "next/link";
import { useContent } from "@/lib/content-store";
import { PageHeader } from "@/components/ui/PageHeader";
import { EditableText } from "@/components/editor/Editable";
import { Icon } from "@/components/ui/Icon";

export default function StudentsPage() {
  const { content } = useContent();
  return (
    <div>
      <PageHeader
        badge="Talabalar uchun"
        title={<EditableText path="students.title" />}
        subtitle={<EditableText path="students.subtitle" multiline />}
        breadcrumbs={[{ label: "Talabalar" }]}
      />

      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {content.students.cards.map((c, i) => (
              <Link
                key={c.id}
                href={c.href}
                className="card group hover:-translate-y-1"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Icon name={c.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-brand-900">
                  <EditableText path={`students.cards[${i}].title`} />
                </h3>
                <p className="mt-2 text-sm text-brand-700/80">
                  <EditableText path={`students.cards[${i}].description`} multiline />
                </p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700">
                  Ko'rish
                  <Icon name="ArrowRight" className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
