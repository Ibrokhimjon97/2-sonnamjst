"use client";

import { useContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Icon } from "@/components/ui/Icon";
import { uid } from "@/lib/utils";

export default function AdminSettingsPage() {
  const { content, updateAt } = useContent();
  const s = content.settings;

  return (
    <div>
      <AdminPageHeader
        icon="Settings"
        title="Sayt sozlamalari"
        description="Asosiy sayt ma'lumotlari, aloqa va ijtimoiy tarmoqlar."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card space-y-3">
          <h2 className="font-display text-lg font-bold text-brand-900">
            Asosiy ma'lumotlar
          </h2>
          <div>
            <label className="label">Sayt nomi</label>
            <input
              className="input"
              value={s.siteName}
              onChange={(e) => updateAt("settings.siteName", e.target.value)}
            />
          </div>
          <div>
            <label className="label">Qisqa nom</label>
            <input
              className="input"
              value={s.siteShortName}
              onChange={(e) =>
                updateAt("settings.siteShortName", e.target.value)
              }
            />
          </div>
          <div>
            <label className="label">Slogan / tagline</label>
            <input
              className="input"
              value={s.tagline}
              onChange={(e) => updateAt("settings.tagline", e.target.value)}
            />
          </div>
          <div>
            <label className="label">Logo URL</label>
            <input
              className="input"
              value={s.logoUrl}
              onChange={(e) => updateAt("settings.logoUrl", e.target.value)}
            />
          </div>
        </div>

        <div className="card space-y-3">
          <h2 className="font-display text-lg font-bold text-brand-900">
            Aloqa
          </h2>
          <div>
            <label className="label">Telefon</label>
            <input
              className="input"
              value={s.phone}
              onChange={(e) => updateAt("settings.phone", e.target.value)}
            />
          </div>
          <div>
            <label className="label">Email</label>
            <input
              className="input"
              value={s.email}
              onChange={(e) => updateAt("settings.email", e.target.value)}
            />
          </div>
          <div>
            <label className="label">Manzil</label>
            <textarea
              className="input min-h-[60px]"
              value={s.address}
              onChange={(e) => updateAt("settings.address", e.target.value)}
            />
          </div>
          <div>
            <label className="label">Ish vaqti</label>
            <input
              className="input"
              value={s.workingHours}
              onChange={(e) =>
                updateAt("settings.workingHours", e.target.value)
              }
            />
          </div>
          <div>
            <label className="label">Xarita iframe URL</label>
            <input
              className="input"
              value={s.mapEmbedUrl}
              onChange={(e) => updateAt("settings.mapEmbedUrl", e.target.value)}
            />
          </div>
        </div>

        <div className="card space-y-3 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-brand-900">
              Ijtimoiy tarmoqlar
            </h2>
            <button
              type="button"
              onClick={() =>
                updateAt("settings.socials", [
                  ...s.socials,
                  {
                    id: uid("s"),
                    label: "Yangi tarmoq",
                    href: "https://",
                    icon: "telegram",
                  },
                ])
              }
              className="btn-ghost text-xs"
            >
              <Icon name="Plus" className="h-3.5 w-3.5" /> qo'shish
            </button>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {s.socials.map((soc, i) => (
              <div key={soc.id} className="flex flex-wrap items-center gap-2 rounded-2xl bg-brand-50/40 p-3 ring-1 ring-brand-100">
                <input
                  className="input flex-1 min-w-[150px]"
                  placeholder="Nomi"
                  value={soc.label}
                  onChange={(e) =>
                    updateAt(`settings.socials[${i}].label`, e.target.value)
                  }
                />
                <select
                  className="input w-32"
                  value={soc.icon}
                  onChange={(e) =>
                    updateAt(`settings.socials[${i}].icon`, e.target.value)
                  }
                >
                  {["facebook", "instagram", "telegram", "youtube", "twitter"].map(
                    (n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ),
                  )}
                </select>
                <input
                  className="input flex-1 min-w-[200px]"
                  placeholder="URL"
                  value={soc.href}
                  onChange={(e) =>
                    updateAt(`settings.socials[${i}].href`, e.target.value)
                  }
                />
                <button
                  onClick={() =>
                    updateAt(
                      "settings.socials",
                      s.socials.filter((_, idx) => idx !== i),
                    )
                  }
                  className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                >
                  <Icon name="Trash2" className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
