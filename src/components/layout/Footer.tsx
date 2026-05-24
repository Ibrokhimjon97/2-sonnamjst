"use client";

import Link from "next/link";
import { useContent } from "@/lib/content-store";
import { Icon } from "@/components/ui/Icon";
import { EditableText } from "@/components/editor/Editable";

const ICON_MAP: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  telegram: "Send",
  youtube: "Youtube",
  twitter: "Twitter",
};

export function Footer() {
  const { content } = useContent();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 bg-brand-950 text-brand-50">
      <div className="container grid grid-cols-1 gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 text-white">
              <Icon name="HeartPulse" className="h-6 w-6" />
            </span>
            <div className="font-display text-lg font-bold">
              <EditableText path="settings.siteName" />
            </div>
          </div>
          <p className="mt-4 max-w-xs text-sm text-brand-100/70">
            <EditableText path="settings.tagline" multiline />
          </p>
          <div className="mt-5 flex items-center gap-2">
            {content.settings.socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <Icon name={ICON_MAP[s.icon] || "Globe2"} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Sayt navigatsiyasi
          </h4>
          <ul className="space-y-2 text-sm text-brand-100/80">
            {content.menu.slice(0, 6).map((m) => (
              <li key={m.id}>
                <Link href={m.href} className="hover:text-white">
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Yo'nalishlar
          </h4>
          <ul className="space-y-2 text-sm text-brand-100/80">
            {content.programs.slice(0, 6).map((p) => (
              <li key={p.id}>
                <Link
                  href={`/programs/${p.slug}`}
                  className="hover:text-white"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Aloqa
          </h4>
          <ul className="space-y-3 text-sm text-brand-100/80">
            <li className="flex items-start gap-2">
              <Icon name="MapPin" className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <EditableText path="settings.address" multiline />
            </li>
            <li className="flex items-start gap-2">
              <Icon name="Phone" className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <EditableText path="settings.phone" />
            </li>
            <li className="flex items-start gap-2">
              <Icon name="Mail" className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <EditableText path="settings.email" />
            </li>
            <li className="flex items-start gap-2">
              <Icon name="Clock" className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <EditableText path="settings.workingHours" />
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-5 text-xs text-brand-100/60 sm:flex-row">
          <span>
            © {year} <EditableText path="settings.siteName" /> — Barcha huquqlar himoyalangan.
          </span>
          <div className="flex items-center gap-3">
            <Link href="/admin/login" className="hover:text-white">
              Admin panel
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
