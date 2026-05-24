"use client";

import { useContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Icon } from "@/components/ui/Icon";
import { uid } from "@/lib/utils";

export default function AdminGalleryPage() {
  const { content, updateAt } = useContent();
  const list = content.gallery;

  const update = (idx: number, patch: Partial<(typeof list)[number]>) => {
    updateAt(`gallery[${idx}]`, { ...list[idx], ...patch });
  };
  const remove = (idx: number) => {
    if (!confirm("Suratni o'chirmoqchimisiz?")) return;
    updateAt(
      "gallery",
      list.filter((_, i) => i !== idx),
    );
  };
  const add = () => {
    updateAt("gallery", [
      ...list,
      {
        id: uid("g"),
        src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
        caption: "Yangi rasm",
        category: "Boshqa",
      },
    ]);
  };

  return (
    <div>
      <AdminPageHeader
        icon="Images"
        title="Galereya"
        description="Saytdagi rasmlar to'plami."
        actions={
          <button onClick={add} className="btn-primary">
            <Icon name="Plus" className="h-4 w-4" /> Rasm qo'shish
          </button>
        }
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((g, i) => (
          <div key={g.id} className="card space-y-3 p-4">
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-brand-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.src} alt="" className="h-full w-full object-cover" />
            </div>
            <input
              className="input"
              placeholder="Rasm URL"
              value={g.src}
              onChange={(e) => update(i, { src: e.target.value })}
            />
            <input
              className="input"
              placeholder="Sarlavha"
              value={g.caption}
              onChange={(e) => update(i, { caption: e.target.value })}
            />
            <div className="flex items-center gap-2">
              <input
                className="input"
                placeholder="Kategoriya"
                value={g.category}
                onChange={(e) => update(i, { category: e.target.value })}
              />
              <button
                onClick={() => remove(i)}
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
