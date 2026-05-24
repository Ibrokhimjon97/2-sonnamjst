"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useContent } from "@/lib/content-store";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import { EditableText } from "@/components/editor/Editable";

export function Header() {
  const { content, isEditing } = useContent();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all",
        scrolled || isEditing
          ? "bg-white/85 shadow-sm backdrop-blur"
          : "bg-white",
      )}
    >
      {/* Top bar */}
      <div className="hidden border-b border-brand-100/60 bg-brand-50/40 lg:block">
        <div className="container flex items-center justify-between py-1.5 text-xs text-brand-700/80">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Icon name="MapPin" className="h-3.5 w-3.5" />
              <EditableText path="settings.address" />
            </span>
            <span className="flex items-center gap-1.5">
              <Icon name="Clock" className="h-3.5 w-3.5" />
              <EditableText path="settings.workingHours" />
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:${content.settings.phone}`} className="flex items-center gap-1.5 hover:text-brand-700">
              <Icon name="Phone" className="h-3.5 w-3.5" />
              <EditableText path="settings.phone" />
            </a>
            <a href={`mailto:${content.settings.email}`} className="flex items-center gap-1.5 hover:text-brand-700">
              <Icon name="Mail" className="h-3.5 w-3.5" />
              <EditableText path="settings.email" />
            </a>
          </div>
        </div>
      </div>

      <div className="container flex h-16 items-center justify-between gap-4 lg:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-soft">
            <Icon name="HeartPulse" className="h-6 w-6" />
          </span>
          <div className="leading-tight">
            <div className="font-display text-base font-bold text-brand-900 sm:text-[15px] md:text-lg">
              <EditableText path="settings.siteName" />
            </div>
            <div className="hidden text-[11px] text-brand-700/70 sm:block">
              <EditableText path="settings.tagline" />
            </div>
          </div>
        </Link>

        {/* Desktop menu */}
        <nav className="hidden items-center gap-1 lg:flex">
          {content.menu.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-medium transition",
                isActive(item.href)
                  ? "bg-brand-50 text-brand-700"
                  : "text-brand-900 hover:bg-brand-50 hover:text-brand-700",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/admissions"
            className="hidden btn-primary lg:inline-flex"
          >
            <Icon name="GraduationCap" className="h-4 w-4" />
            Hujjat topshirish
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="grid h-10 w-10 place-items-center rounded-xl text-brand-900 ring-1 ring-brand-100 lg:hidden"
            aria-label="Menu"
          >
            <Icon name={open ? "X" : "Menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-brand-100/60 bg-white lg:hidden">
          <nav className="container flex flex-col gap-1 py-3">
            {content.menu.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "rounded-xl px-3 py-2.5 text-sm font-medium transition",
                  isActive(item.href)
                    ? "bg-brand-50 text-brand-700"
                    : "text-brand-900 hover:bg-brand-50",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/admissions" className="btn-primary mt-2">
              <Icon name="GraduationCap" className="h-4 w-4" />
              Hujjat topshirish
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
