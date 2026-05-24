"use client";

import { useContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Icon } from "@/components/ui/Icon";
import { uid } from "@/lib/utils";

export default function AdminLeadershipPage() {
  const { content, updateAt } = useContent();
  const list = content.about.leadership;

  const update = (idx: number, patch: Partial<(typeof list)[number]>) => {
    updateAt(`about.leadership[${idx}]`, { ...list[idx], ...patch });
  };

  const remove = (idx: number) => {
    if (!confirm("Rahbariyat a'zosini o'chirmoqchimisiz?")) return;
    updateAt(
      "about.leadership",
      list.filter((_, i) => i !== idx),
    );
  };

  const add = () => {
    updateAt("about.leadership", [
      ...list,
      {
        id: uid("l"),
        name: "Yangi a'zo",
        role: "Lavozim",
        bio: "",
        photo:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
        email: "",
        phone: "",
      },
    ]);
  };

  return (
    <div>
      <AdminPageHeader
        icon="Users"
        title="Rahbariyat"
        description="Texnikum rahbariyat a'zolarini boshqarish."
        actions={
          <button onClick={add} className="btn-primary">
            <Icon name="Plus" className="h-4 w-4" /> A'zo qo'shish
          </button>
        }
      />
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((m, i) => (
          <div key={m.id} className="card space-y-3">
            <div className="flex items-start gap-3">
              <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-2xl bg-brand-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.photo} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="flex-1 space-y-2">
                <input
                  className="input"
                  placeholder="To'liq ism"
                  value={m.name}
                  onChange={(e) => update(i, { name: e.target.value })}
                />
                <input
                  className="input"
                  placeholder="Lavozim"
                  value={m.role}
                  onChange={(e) => update(i, { role: e.target.value })}
                />
              </div>
              <button
                onClick={() => remove(i)}
                className="rounded-lg p-2 text-red-600 hover:bg-red-50"
              >
                <Icon name="Trash2" className="h-4 w-4" />
              </button>
            </div>
            <input
              className="input"
              placeholder="Surat URL"
              value={m.photo}
              onChange={(e) => update(i, { photo: e.target.value })}
            />
            <textarea
              className="input min-h-[80px]"
              placeholder="Bio"
              value={m.bio}
              onChange={(e) => update(i, { bio: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                className="input"
                placeholder="Email"
                value={m.email || ""}
                onChange={(e) => update(i, { email: e.target.value })}
              />
              <input
                className="input"
                placeholder="Telefon"
                value={m.phone || ""}
                onChange={(e) => update(i, { phone: e.target.value })}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
