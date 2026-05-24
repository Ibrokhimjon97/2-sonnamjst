"use client";

import { useState } from "react";
import { useContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Icon, COMMON_ICONS } from "@/components/ui/Icon";
import { uid, slugify } from "@/lib/utils";
import type { ProgramItem } from "@/types/content";
import { ListEditor } from "@/components/admin/ListEditor";

export default function AdminProgramsPage() {
  const { content, updateAt } = useContent();
  const [editing, setEditing] = useState<ProgramItem | null>(null);

  const list = content.programs;

  const save = (p: ProgramItem) => {
    const idx = list.findIndex((x) => x.id === p.id);
    if (idx === -1) updateAt("programs", [...list, p]);
    else updateAt(`programs[${idx}]`, p);
    setEditing(null);
  };

  const remove = (id: string) => {
    if (!confirm("Yo'nalishni o'chirmoqchimisiz?")) return;
    updateAt(
      "programs",
      list.filter((x) => x.id !== id),
    );
  };

  return (
    <div>
      <AdminPageHeader
        icon="GraduationCap"
        title="Yo'nalishlarni boshqarish"
        description="Texnikum yo'nalishlarini qo'shish, tahrirlash va o'chirish."
        actions={
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: uid("p"),
                slug: "",
                title: "",
                shortDescription: "",
                description: "",
                duration: "3 yil",
                language: "O'zbek",
                studentsCount: "0+",
                image:
                  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
                icon: "Stethoscope",
                features: [],
                careers: [],
              })
            }
            className="btn-primary"
          >
            <Icon name="Plus" className="h-4 w-4" /> Yangi yo'nalish
          </button>
        }
      />

      {editing && (
        <ProgramEditor
          item={editing}
          onSave={save}
          onCancel={() => setEditing(null)}
        />
      )}

      <div className="grid gap-3 md:grid-cols-2">
        {list.map((p) => (
          <div key={p.id} className="card flex items-start gap-4 p-4">
            <div className="h-20 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-brand-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <Icon name={p.icon} className="h-4 w-4 text-brand-700" />
                <h3 className="truncate font-display text-base font-semibold text-brand-900">
                  {p.title || "(nom yo'q)"}
                </h3>
              </div>
              <div className="mt-1 flex flex-wrap gap-2 text-[11px] text-brand-700/70">
                <span>{p.duration}</span>
                <span>•</span>
                <span>{p.language}</span>
                <span>•</span>
                <span>{p.studentsCount}</span>
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-brand-700/70">
                {p.shortDescription}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setEditing(p)}
                className="rounded-lg p-2 text-brand-700 hover:bg-brand-50"
              >
                <Icon name="Pencil" className="h-4 w-4" />
              </button>
              <button
                onClick={() => remove(p.id)}
                className="rounded-lg p-2 text-red-600 hover:bg-red-50"
              >
                <Icon name="Trash2" className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProgramEditor({
  item,
  onSave,
  onCancel,
}: {
  item: ProgramItem;
  onSave: (p: ProgramItem) => void;
  onCancel: () => void;
}) {
  const [d, setD] = useState<ProgramItem>(item);
  return (
    <div className="card mb-6 space-y-4 ring-2 ring-brand-200">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-brand-900">
          {item.title ? "Yo'nalishni tahrirlash" : "Yangi yo'nalish"}
        </h2>
        <button onClick={onCancel} className="rounded-lg p-2 hover:bg-brand-50">
          <Icon name="X" className="h-4 w-4" />
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="label">Yo'nalish nomi</label>
          <input
            className="input"
            value={d.title}
            onChange={(e) => {
              const t = e.target.value;
              setD({ ...d, title: t, slug: d.slug || slugify(t) });
            }}
          />
        </div>
        <div>
          <label className="label">Slug</label>
          <input
            className="input"
            value={d.slug}
            onChange={(e) => setD({ ...d, slug: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Davomiyligi</label>
          <input
            className="input"
            value={d.duration}
            onChange={(e) => setD({ ...d, duration: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Ta'lim tili</label>
          <input
            className="input"
            value={d.language}
            onChange={(e) => setD({ ...d, language: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Talabalar soni</label>
          <input
            className="input"
            value={d.studentsCount}
            onChange={(e) => setD({ ...d, studentsCount: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Icon</label>
          <select
            className="input"
            value={d.icon}
            onChange={(e) => setD({ ...d, icon: e.target.value })}
          >
            {COMMON_ICONS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="label">Rasm URL</label>
          <input
            className="input"
            value={d.image}
            onChange={(e) => setD({ ...d, image: e.target.value })}
          />
        </div>
      </div>
      <div>
        <label className="label">Qisqa tavsif</label>
        <textarea
          className="input min-h-[70px]"
          value={d.shortDescription}
          onChange={(e) => setD({ ...d, shortDescription: e.target.value })}
        />
      </div>
      <div>
        <label className="label">Batafsil tavsif</label>
        <textarea
          className="input min-h-[120px]"
          value={d.description}
          onChange={(e) => setD({ ...d, description: e.target.value })}
        />
      </div>
      <ListEditor
        title="Asosiy kompetensiyalar"
        items={d.features}
        onChange={(items) => setD({ ...d, features: items })}
      />
      <ListEditor
        title="Karyera imkoniyatlari"
        items={d.careers}
        onChange={(items) => setD({ ...d, careers: items })}
      />
      <div className="flex items-center justify-end gap-2">
        <button onClick={onCancel} className="btn-ghost text-xs">
          Bekor qilish
        </button>
        <button onClick={() => onSave(d)} className="btn-primary text-xs">
          <Icon name="Save" className="h-3.5 w-3.5" /> Saqlash
        </button>
      </div>
    </div>
  );
}
