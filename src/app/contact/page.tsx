"use client";

import { useState } from "react";
import { useContent } from "@/lib/content-store";
import { PageHeader } from "@/components/ui/PageHeader";
import { EditableText } from "@/components/editor/Editable";
import { Icon } from "@/components/ui/Icon";

const SOCIAL_ICON: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  telegram: "Send",
  youtube: "Youtube",
  twitter: "Twitter",
};

export default function ContactPage() {
  const { content } = useContent();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  return (
    <div>
      <PageHeader
        badge="Aloqa"
        title={<EditableText path="contact.title" />}
        subtitle={<EditableText path="contact.subtitle" multiline />}
        breadcrumbs={[{ label: "Aloqa" }]}
      />

      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div className="space-y-5">
            <ContactCard
              icon="MapPin"
              title="Manzil"
              content={<EditableText path="settings.address" />}
            />
            <ContactCard
              icon="Phone"
              title="Telefon"
              content={
                <a
                  href={`tel:${content.settings.phone}`}
                  className="hover:text-brand-700"
                >
                  <EditableText path="settings.phone" />
                </a>
              }
            />
            <ContactCard
              icon="Mail"
              title="Email"
              content={
                <a
                  href={`mailto:${content.settings.email}`}
                  className="hover:text-brand-700"
                >
                  <EditableText path="settings.email" />
                </a>
              }
            />
            <ContactCard
              icon="Clock"
              title="Ish vaqti"
              content={<EditableText path="settings.workingHours" />}
            />
            <div className="card">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-700/70">
                Ijtimoiy tarmoqlar
              </h4>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {content.settings.socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700 hover:bg-brand-100"
                  >
                    <Icon name={SOCIAL_ICON[s.icon] || "Globe2"} className="h-4 w-4" />
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            {sent ? (
              <div className="py-10 text-center">
                <span className="grid h-16 w-16 mx-auto place-items-center rounded-full bg-brand-50 text-brand-600">
                  <Icon name="CheckCircle2" className="h-8 w-8" />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-brand-900">
                  Xabar yuborildi!
                </h3>
                <p className="mt-2 text-sm text-brand-700/80">
                  Sizning murojaatingiz qabul qilindi. Tez orada bog'lanamiz.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <h3 className="font-display text-xl font-bold text-brand-900">
                  Bizga xabar yuboring
                </h3>
                <p className="mt-1 text-sm text-brand-700/70">
                  Forma orqali murojaat qoldiring, tez orada javob beramiz.
                </p>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">Ism</label>
                    <input
                      className="input"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="label">Telefon</label>
                    <input
                      className="input"
                      type="tel"
                      placeholder="+998..."
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="label">Email</label>
                  <input
                    className="input"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
                </div>
                <div className="mt-4">
                  <label className="label">Xabar</label>
                  <textarea
                    className="input min-h-[140px] resize-y"
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                  />
                </div>
                <button type="submit" className="btn-primary mt-5 w-full">
                  Xabarni yuborish
                  <Icon name="Send" className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container">
          <div className="overflow-hidden rounded-3xl ring-1 ring-brand-100 shadow-soft">
            <iframe
              src={content.settings.mapEmbedUrl}
              className="h-[420px] w-full"
              loading="lazy"
              title="Xarita"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactCard({
  icon,
  title,
  content,
}: {
  icon: string;
  title: string;
  content: React.ReactNode;
}) {
  return (
    <div className="card flex items-start gap-4">
      <span className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-brand-700/70">
          {title}
        </div>
        <div className="mt-1 text-base font-medium text-brand-900">
          {content}
        </div>
      </div>
    </div>
  );
}
