"use client";

import { useContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Icon, COMMON_ICONS } from "@/components/ui/Icon";
import { uid } from "@/lib/utils";

export default function AdminContentPage() {
  const { content, updateAt } = useContent();

  return (
    <div className="space-y-10">
      <AdminPageHeader
        icon="Home"
        title="Bosh sahifa kontenti"
        description="Bosh sahifaning asosiy bo'limlarini boshqarish: Hero, Statistika, Nima uchun biz, FAQ, CTA."
      />

      {/* HERO */}
      <Section title="Hero (yuqori bo'lim)" icon="Sparkles">
        <Field
          label="Belgi (badge)"
          value={content.hero.badge}
          onChange={(v) => updateAt("hero.badge", v)}
        />
        <Field
          label="Sarlavha"
          value={content.hero.title}
          onChange={(v) => updateAt("hero.title", v)}
        />
        <Field
          label="Ajratilgan qism"
          value={content.hero.highlightedTitle}
          onChange={(v) => updateAt("hero.highlightedTitle", v)}
        />
        <Field
          label="Tavsif"
          value={content.hero.description}
          onChange={(v) => updateAt("hero.description", v)}
          multiline
        />
        <Field
          label="Background rasm URL"
          value={content.hero.backgroundImage}
          onChange={(v) => updateAt("hero.backgroundImage", v)}
        />
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wider text-brand-700/70">
              Asosiy tugma
            </div>
            <input
              className="input"
              placeholder="Yorliq"
              value={content.hero.primaryCta.label}
              onChange={(e) =>
                updateAt("hero.primaryCta.label", e.target.value)
              }
            />
            <input
              className="input"
              placeholder="Havola"
              value={content.hero.primaryCta.href}
              onChange={(e) =>
                updateAt("hero.primaryCta.href", e.target.value)
              }
            />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wider text-brand-700/70">
              Ikkilamchi tugma
            </div>
            <input
              className="input"
              placeholder="Yorliq"
              value={content.hero.secondaryCta.label}
              onChange={(e) =>
                updateAt("hero.secondaryCta.label", e.target.value)
              }
            />
            <input
              className="input"
              placeholder="Havola"
              value={content.hero.secondaryCta.href}
              onChange={(e) =>
                updateAt("hero.secondaryCta.href", e.target.value)
              }
            />
          </div>
        </div>
      </Section>

      {/* STATS */}
      <Section title="Statistika" icon="BarChart">
        <ItemList
          items={content.stats}
          onAdd={() =>
            updateAt("stats", [
              ...content.stats,
              { id: uid("s"), value: "0+", label: "Yangi", icon: "Sparkles" },
            ])
          }
          onRemove={(i) =>
            updateAt(
              "stats",
              content.stats.filter((_, idx) => idx !== i),
            )
          }
          renderItem={(s, i) => (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <input
                className="input"
                placeholder="Qiymat"
                value={s.value}
                onChange={(e) => updateAt(`stats[${i}].value`, e.target.value)}
              />
              <input
                className="input"
                placeholder="Yorliq"
                value={s.label}
                onChange={(e) => updateAt(`stats[${i}].label`, e.target.value)}
              />
              <select
                className="input"
                value={s.icon}
                onChange={(e) => updateAt(`stats[${i}].icon`, e.target.value)}
              >
                {COMMON_ICONS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          )}
        />
      </Section>

      {/* WHY US */}
      <Section title="Nega biz?" icon="ShieldCheck">
        <Field
          label="Sarlavha"
          value={content.whyUs.title}
          onChange={(v) => updateAt("whyUs.title", v)}
        />
        <Field
          label="Tavsif"
          value={content.whyUs.subtitle}
          onChange={(v) => updateAt("whyUs.subtitle", v)}
          multiline
        />
        <ItemList
          items={content.whyUs.items}
          onAdd={() =>
            updateAt("whyUs.items", [
              ...content.whyUs.items,
              {
                id: uid("w"),
                icon: "Sparkles",
                title: "Yangi xususiyat",
                description: "",
              },
            ])
          }
          onRemove={(i) =>
            updateAt(
              "whyUs.items",
              content.whyUs.items.filter((_, idx) => idx !== i),
            )
          }
          renderItem={(it, i) => (
            <div className="space-y-2">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <select
                  className="input"
                  value={it.icon}
                  onChange={(e) =>
                    updateAt(`whyUs.items[${i}].icon`, e.target.value)
                  }
                >
                  {COMMON_ICONS.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
                <input
                  className="input sm:col-span-2"
                  value={it.title}
                  onChange={(e) =>
                    updateAt(`whyUs.items[${i}].title`, e.target.value)
                  }
                />
              </div>
              <textarea
                className="input min-h-[60px]"
                value={it.description}
                onChange={(e) =>
                  updateAt(`whyUs.items[${i}].description`, e.target.value)
                }
              />
            </div>
          )}
        />
      </Section>

      {/* CTA */}
      <Section title="Chaqiriq (CTA)" icon="Megaphone">
        <Field
          label="Sarlavha"
          value={content.cta.title}
          onChange={(v) => updateAt("cta.title", v)}
        />
        <Field
          label="Tavsif"
          value={content.cta.description}
          onChange={(v) => updateAt("cta.description", v)}
          multiline
        />
        <Field
          label="Background rasm"
          value={content.cta.image}
          onChange={(v) => updateAt("cta.image", v)}
        />
      </Section>

      {/* FAQ */}
      <Section title="Tez-tez beriladigan savollar (FAQ)" icon="HelpCircle">
        <ItemList
          items={content.faq}
          onAdd={() =>
            updateAt("faq", [
              ...content.faq,
              { id: uid("f"), question: "Yangi savol", answer: "" },
            ])
          }
          onRemove={(i) =>
            updateAt(
              "faq",
              content.faq.filter((_, idx) => idx !== i),
            )
          }
          renderItem={(f, i) => (
            <div className="space-y-2">
              <input
                className="input"
                placeholder="Savol"
                value={f.question}
                onChange={(e) => updateAt(`faq[${i}].question`, e.target.value)}
              />
              <textarea
                className="input min-h-[80px]"
                placeholder="Javob"
                value={f.answer}
                onChange={(e) => updateAt(`faq[${i}].answer`, e.target.value)}
              />
            </div>
          )}
        />
      </Section>
    </div>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card space-y-4">
      <div className="flex items-center gap-3 border-b border-brand-100 pb-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-700">
          <Icon name={icon} className="h-4 w-4" />
        </span>
        <h2 className="font-display text-lg font-bold text-brand-900">
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  multiline,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      {multiline ? (
        <textarea
          className="input min-h-[80px]"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className="input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

function ItemList<T extends { id: string }>({
  items,
  onAdd,
  onRemove,
  renderItem,
}: {
  items: T[];
  onAdd: () => void;
  onRemove: (i: number) => void;
  renderItem: (item: T, i: number) => React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={item.id} className="rounded-2xl bg-brand-50/40 p-3 ring-1 ring-brand-100">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] font-medium uppercase tracking-wider text-brand-700/60">
              #{i + 1}
            </span>
            <button
              onClick={() => onRemove(i)}
              className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
            >
              <Icon name="Trash2" className="h-3.5 w-3.5" />
            </button>
          </div>
          {renderItem(item, i)}
        </div>
      ))}
      <button onClick={onAdd} className="btn-secondary w-full">
        <Icon name="Plus" className="h-4 w-4" /> Element qo'shish
      </button>
    </div>
  );
}
