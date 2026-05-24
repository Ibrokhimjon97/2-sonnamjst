"use client";

import { useContent } from "@/lib/content-store";
import { PageHeader } from "@/components/ui/PageHeader";
import { Stats } from "@/components/sections/Stats";
import { EditableText, EditableImage } from "@/components/editor/Editable";
import { Icon } from "@/components/ui/Icon";

export default function AboutPage() {
  const { content } = useContent();
  return (
    <div>
      <PageHeader
        badge="Texnikum haqida"
        title={<EditableText path="about.title" />}
        subtitle={<EditableText path="about.subtitle" multiline />}
        breadcrumbs={[{ label: "Texnikum haqida" }]}
      />

      <Stats />

      <section className="section">
        <div className="container grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-soft ring-1 ring-brand-100">
              <EditableImage
                path="about.image"
                alt="Texnikum binosi"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-8" id="history">
            <div>
              <span className="chip">
                <Icon name="History" className="h-3.5 w-3.5" /> Tarix
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-brand-900">
                <EditableText path="about.historyTitle" />
              </h2>
              <p className="mt-3 text-brand-700/80">
                <EditableText path="about.historyText" multiline />
              </p>
            </div>
            <div id="mission">
              <span className="chip">
                <Icon name="Target" className="h-3.5 w-3.5" /> Missiya
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-brand-900">
                <EditableText path="about.missionTitle" />
              </h3>
              <p className="mt-2 text-brand-700/80">
                <EditableText path="about.missionText" multiline />
              </p>
            </div>
            <div>
              <span className="chip">
                <Icon name="Lightbulb" className="h-3.5 w-3.5" /> Maqsad
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-brand-900">
                <EditableText path="about.visionTitle" />
              </h3>
              <p className="mt-2 text-brand-700/80">
                <EditableText path="about.visionText" multiline />
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="leadership" className="section bg-gradient-to-b from-brand-50/40 to-white">
        <div className="container">
          <div className="mb-12 max-w-2xl">
            <span className="chip">
              <Icon name="Users" className="h-3.5 w-3.5" /> Rahbariyat
            </span>
            <h2 className="section-title mt-4">Texnikum rahbariyati</h2>
            <p className="mt-3 text-base text-brand-700/80">
              Tajribali pedagoglar va menejerlar jamoasi talabalarimizning
              muvaffaqiyati uchun mas'uliyat hisini his qiladi.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.about.leadership.map((m, i) => (
              <article key={m.id} className="card overflow-hidden p-0">
                <div className="aspect-[4/5] overflow-hidden">
                  <EditableImage
                    path={`about.leadership[${i}].photo`}
                    alt={m.name}
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-semibold text-brand-900">
                    <EditableText path={`about.leadership[${i}].name`} />
                  </h3>
                  <p className="text-xs text-brand-700/70">
                    <EditableText path={`about.leadership[${i}].role`} />
                  </p>
                  <p className="mt-3 line-clamp-3 text-xs text-brand-700/80">
                    <EditableText path={`about.leadership[${i}].bio`} multiline />
                  </p>
                  {m.email && (
                    <a
                      href={`mailto:${m.email}`}
                      className="mt-3 inline-flex items-center gap-1 text-xs text-brand-700 hover:text-brand-800"
                    >
                      <Icon name="Mail" className="h-3.5 w-3.5" /> {m.email}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
