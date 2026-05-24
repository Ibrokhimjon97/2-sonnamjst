"use client";

import Link from "next/link";
import { useContent } from "@/lib/content-store";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export function EditToolbar() {
  const {
    isAdmin,
    isEditing,
    setEditing,
    draftDirty,
    publish,
    discard,
    setIsAdmin,
  } = useContent();

  if (!isAdmin) return null;

  return (
    <div className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2">
      <div className="flex items-center gap-2 rounded-full bg-brand-900 px-2 py-2 text-sm text-white shadow-2xl">
        <button
          type="button"
          onClick={() => setEditing(!isEditing)}
          className={cn(
            "flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition",
            isEditing
              ? "bg-accent-500 text-white"
              : "bg-white/10 hover:bg-white/20",
          )}
          title="Tahrir rejimini yoqish/o'chirish"
        >
          <Icon name={isEditing ? "PenLine" : "Pencil"} className="h-3.5 w-3.5" />
          {isEditing ? "Tahrir rejimi yoqilgan" : "Tahrirlash"}
        </button>

        {isEditing && (
          <>
            <span className="h-4 w-px bg-white/20" />
            <button
              type="button"
              onClick={discard}
              disabled={!draftDirty}
              className="flex items-center gap-1 rounded-full px-3 py-1.5 text-xs hover:bg-white/10 disabled:opacity-40"
              title="O'zgarishlarni bekor qilish"
            >
              <Icon name="Undo2" className="h-3.5 w-3.5" />
              Bekor qilish
            </button>
            <button
              type="button"
              onClick={publish}
              disabled={!draftDirty}
              className="flex items-center gap-1 rounded-full bg-brand-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-400 disabled:opacity-40"
              title="O'zgarishlarni nashr qilish"
            >
              <Icon name="UploadCloud" className="h-3.5 w-3.5" />
              Nashr qilish {draftDirty && <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-accent-400" />}
            </button>
          </>
        )}

        <span className="h-4 w-px bg-white/20" />
        <Link
          href="/admin"
          className="flex items-center gap-1 rounded-full px-3 py-1.5 text-xs hover:bg-white/10"
        >
          <Icon name="LayoutDashboard" className="h-3.5 w-3.5" />
          Admin
        </Link>
        <button
          type="button"
          onClick={() => setIsAdmin(false)}
          className="flex items-center gap-1 rounded-full px-2 py-1.5 text-xs hover:bg-white/10"
          title="Chiqish"
        >
          <Icon name="LogOut" className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
