"use client";

import { useState } from "react";
import { useContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Icon } from "@/components/ui/Icon";
import { uid, slugify, formatDate } from "@/lib/utils";
import type { NewsItem } from "@/types/content";

export default function AdminNewsPage() {
  const { content, updateAt } = useContent();
  const [editing, setEditing] = useState<NewsItem | null>(null);

  const list = content.news;

  const save = (item: NewsItem) => {
    const idx = list.findIndex((n) => n.id === item.id);
    if (idx === -1) {
      updateAt("news", [item, ...list]);
    } else {
      updateAt(`news[${idx}]`, item);
    }
    setEditing(null);
  };

  const remove = (id: string) => {
    if (!confirm("Yangilikni o'chirmoqchimisiz?")) return;
    updateAt(
      "news",
      list.filter((n) => n.id !== id),
    );
  };

  const moveUp = (idx: number) => {
    if (idx === 0) return;
    const arr = [...list];
    [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
    updateAt("news", arr);
  };

  return (
    <div>
      <AdminPageHeader
        icon="Newspaper"
        title="Yangiliklarni boshqarish"
        description="Saytdagi yangiliklarni qo'shish, tahrirlash va o'chirish."
        actions={
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: uid("news"),
                slug: "",
                title: "",
                excerpt: "",
                body: "",
                cover:
                  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
                category: "Yangilik",
                date: new Date().toISOString().slice(0, 10),
                author: "Press-xizmat",
                views: 0,
              })
            }
            className="btn-primary"
          >
            <Icon name="Plus" className="h-4 w-4" />
            Yangi yangilik
          </button>
        }
      />

      {editing && (
        <NewsEditor
          item={editing}
          onSave={save}
          onCancel={() => setEditing(null)}
        />
      )}

      <div className="space-y-3">
        {list.map((n, i) => (
          <div
            key={n.id}
            className="card flex items-start gap-4 p-4"
          >
            <div className="h-20 w-32 flex-shrink-0 overflow-hidden rounded-xl bg-brand-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={n.cover} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-brand-700">
                  {n.category}
                </span>
                <span className="text-brand-700/60">{formatDate(n.date)}</span>
                <span className="text-brand-700/60">• {n.author}</span>
              </div>
              <h3 className="mt-1 font-display text-base font-semibold text-brand-900">
                {n.title || "(nom yo'q)"}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs text-brand-700/70">
                {n.excerpt}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => moveUp(i)}
                disabled={i === 0}
                className="rounded-lg p-2 text-brand-700 hover:bg-brand-50 disabled:opacity-30"
                title="Yuqoriga"
              >
                <Icon name="ChevronUp" className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setEditing(n)}
                className="rounded-lg p-2 text-brand-700 hover:bg-brand-50"
                title="Tahrirlash"
              >
                <Icon name="Pencil" className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => remove(n.id)}
                className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                title="O'chirish"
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

function NewsEditor({
  item,
  onSave,
  onCancel,
}: {
  item: NewsItem;
  onSave: (item: NewsItem) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<NewsItem>(item);
  return (
    <div className="card mb-6 space-y-4 ring-2 ring-brand-200">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-brand-900">
          {item.title ? "Yangilikni tahrirlash" : "Yangi yangilik qo'shish"}
        </h2>
        <button
          onClick={onCancel}
          className="rounded-lg p-2 text-brand-700 hover:bg-brand-50"
        >
          <Icon name="X" className="h-4 w-4" />
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="label">Sarlavha</label>
          <input
            className="input"
            value={draft.title}
            onChange={(e) => {
              const t = e.target.value;
              setDraft({
                ...draft,
                title: t,
                slug: draft.slug || slugify(t),
              });
            }}
          />
        </div>
        <div>
          <label className="label">Slug (URL)</label>
          <input
            className="input"
            value={draft.slug}
            onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Kategoriya</label>
          <input
            className="input"
            value={draft.category}
            onChange={(e) => setDraft({ ...draft, category: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Sana</label>
          <input
            type="date"
            className="input"
            value={draft.date}
            onChange={(e) => setDraft({ ...draft, date: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Muallif</label>
          <input
            className="input"
            value={draft.author}
            onChange={(e) => setDraft({ ...draft, author: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Cover (rasm URL)</label>
          <input
            className="input"
            value={draft.cover}
            onChange={(e) => setDraft({ ...draft, cover: e.target.value })}
          />
        </div>
      </div>
      <div>
        <label className="label">Qisqa tavsif</label>
        <textarea
          className="input min-h-[80px]"
          value={draft.excerpt}
          onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
        />
      </div>
      <div>
        <label className="label">To'liq matn</label>
        <textarea
          className="input min-h-[160px]"
          value={draft.body}
          onChange={(e) => setDraft({ ...draft, body: e.target.value })}
        />
      </div>
      <div className="flex items-center justify-end gap-2">
        <button onClick={onCancel} className="btn-ghost text-xs">
          Bekor qilish
        </button>
        <button onClick={() => onSave(draft)} className="btn-primary text-xs">
          <Icon name="Save" className="h-3.5 w-3.5" />
          Saqlash
        </button>
      </div>
    </div>
  );
}
