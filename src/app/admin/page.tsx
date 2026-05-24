"use client";

import Link from "next/link";
import { useContent } from "@/lib/content-store";
import { Icon } from "@/components/ui/Icon";

export default function AdminDashboard() {
  const { content, draftDirty, publish, reset } = useContent();
  const stats = [
    {
      label: "Yo'nalishlar",
      value: content.programs.length,
      icon: "GraduationCap",
      href: "/admin/programs",
    },
    {
      label: "Yangiliklar",
      value: content.news.length,
      icon: "Newspaper",
      href: "/admin/news",
    },
    {
      label: "Galereya",
      value: content.gallery.length,
      icon: "Images",
      href: "/admin/gallery",
    },
    {
      label: "Menyu elementlari",
      value: content.menu.length,
      icon: "Menu",
      href: "/admin/menu",
    },
    {
      label: "Rahbariyat",
      value: content.about.leadership.length,
      icon: "Users",
      href: "/admin/leadership",
    },
    {
      label: "FAQ",
      value: content.faq.length,
      icon: "HelpCircle",
      href: "/admin/content",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-brand-900">
          Salom, Admin 👋
        </h1>
        <p className="mt-1 text-brand-700/70">
          Sayt kontentini bu yerdan boshqarishingiz mumkin. Vizual tahrirlash
          uchun saytga o'ting va "Tahrirlash" tugmasini bosing.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="card group p-5 hover:-translate-y-1"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
              <Icon name={s.icon} className="h-5 w-5" />
            </span>
            <div className="mt-3 font-display text-2xl font-bold text-brand-900">
              {s.value}
            </div>
            <div className="text-[11px] uppercase tracking-wider text-brand-700/70">
              {s.label}
            </div>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-700">
              <Icon name="Eye" className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-brand-900">
                Vizual tahrirlash
              </h3>
              <p className="mt-1 text-sm text-brand-700/70">
                Saytga o'ting va istalgan matn yoki rasmni bevosita tahrirlang.
                Bo'limlarni drag-and-drop bilan joyini almashtirishingiz mumkin.
              </p>
              <Link href="/" className="btn-primary mt-4 text-xs">
                <Icon name="ExternalLink" className="h-3.5 w-3.5" />
                Saytga o'tish
              </Link>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-50 text-accent-600">
              <Icon name="UploadCloud" className="h-5 w-5" />
            </span>
            <div className="flex-1">
              <h3 className="font-display text-lg font-bold text-brand-900">
                Nashr qilish
              </h3>
              <p className="mt-1 text-sm text-brand-700/70">
                {draftDirty
                  ? "Sizda nashr qilinmagan o'zgarishlar bor. Ularni saqlash uchun \"Nashr qilish\" tugmasini bosing."
                  : "Hozircha nashr qilinmagan o'zgarishlar yo'q."}
              </p>
              <button
                type="button"
                onClick={publish}
                disabled={!draftDirty}
                className="btn-primary mt-4 text-xs disabled:opacity-50"
              >
                <Icon name="UploadCloud" className="h-3.5 w-3.5" />
                Hozir nashr qilish
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-dashed">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-600">
            <Icon name="AlertTriangle" className="h-5 w-5" />
          </span>
          <div className="flex-1">
            <h3 className="font-display text-lg font-bold text-brand-900">
              Boshlang'ich holatga qaytarish
            </h3>
            <p className="mt-1 text-sm text-brand-700/70">
              Barcha o'zgarishlar bekor qilinadi va sayt boshlang'ich holatga
              qaytadi.
            </p>
            <button
              type="button"
              onClick={() => {
                if (confirm("Haqiqatan ham boshlang'ich holatga qaytarmoqchimisiz?")) {
                  reset();
                }
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 text-xs font-medium text-white hover:bg-red-700"
            >
              <Icon name="RefreshCcw" className="h-3.5 w-3.5" />
              Boshlang'ich holatga qaytarish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
