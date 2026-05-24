"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useContent } from "@/lib/content-store";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/admin/content", label: "Bosh sahifa kontenti", icon: "Home" },
  { href: "/admin/news", label: "Yangiliklar", icon: "Newspaper" },
  { href: "/admin/programs", label: "Yo'nalishlar", icon: "GraduationCap" },
  { href: "/admin/menu", label: "Menyu", icon: "Menu" },
  { href: "/admin/leadership", label: "Rahbariyat", icon: "Users" },
  { href: "/admin/gallery", label: "Galereya", icon: "Images" },
  { href: "/admin/settings", label: "Sozlamalar", icon: "Settings" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAdmin, draftDirty, publish, discard, setEditing, isEditing, setIsAdmin } =
    useContent();

  useEffect(() => {
    if (isAdmin || pathname === "/admin/login") return;
    const t = setTimeout(() => {
      if (!isAdmin) router.replace("/admin/login");
    }, 250);
    return () => clearTimeout(t);
  }, [isAdmin, router, pathname]);

  if (pathname === "/admin/login") return <>{children}</>;

  if (!isAdmin) {
    return (
      <div className="container py-32 text-center">
        <p>Yo'naltirish...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-50/40">
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr]">
        <aside className="lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto bg-white ring-1 ring-brand-100">
          <div className="flex items-center gap-3 border-b border-brand-100 px-5 py-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
              <Icon name="HeartPulse" className="h-5 w-5" />
            </span>
            <div>
              <div className="font-display text-sm font-bold text-brand-900">
                Admin Panel
              </div>
              <div className="text-[10px] uppercase tracking-wider text-brand-700/60">
                CMS Boshqaruvi
              </div>
            </div>
          </div>
          <nav className="space-y-1 p-3">
            {NAV.map((n) => {
              const active =
                n.href === "/admin"
                  ? pathname === "/admin"
                  : pathname?.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                    active
                      ? "bg-brand-50 text-brand-700 ring-1 ring-brand-100"
                      : "text-brand-900/80 hover:bg-brand-50",
                  )}
                >
                  <Icon name={n.icon} className="h-4 w-4" />
                  {n.label}
                </Link>
              );
            })}
          </nav>
          <div className="border-t border-brand-100 p-3 space-y-2">
            <Link
              href="/"
              onClick={() => setEditing(true)}
              className="flex w-full items-center gap-2 rounded-xl bg-brand-600 px-3 py-2.5 text-sm font-medium text-white hover:bg-brand-700"
            >
              <Icon name="Eye" className="h-4 w-4" />
              Vizual tahrirlash
            </Link>
            <button
              type="button"
              onClick={() => {
                setIsAdmin(false);
                router.push("/");
              }}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-brand-700 hover:bg-brand-50"
            >
              <Icon name="LogOut" className="h-4 w-4" />
              Chiqish
            </button>
          </div>
        </aside>

        <div>
          <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-brand-100 bg-white/85 px-5 py-3 backdrop-blur">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-brand-700/60">Holat:</span>
              {draftDirty ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-accent-50 px-2.5 py-1 text-xs font-medium text-accent-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
                  Nashr qilinmagan o'zgarishlar
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700">
                  <Icon name="CheckCircle2" className="h-3 w-3" />
                  Hammasi nashr qilingan
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={discard}
                disabled={!draftDirty}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-brand-700 hover:bg-brand-50 disabled:opacity-40"
              >
                <Icon name="Undo2" className="mr-1 inline h-3.5 w-3.5" />
                Bekor qilish
              </button>
              <button
                type="button"
                onClick={publish}
                disabled={!draftDirty}
                className="rounded-full bg-brand-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-brand-700 disabled:opacity-40"
              >
                <Icon name="UploadCloud" className="mr-1 inline h-3.5 w-3.5" />
                Nashr qilish
              </button>
            </div>
          </header>
          <div className="p-5 lg:p-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
