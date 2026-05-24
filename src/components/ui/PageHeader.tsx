"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export function PageHeader({
  badge,
  title,
  subtitle,
  breadcrumbs,
}: {
  badge?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="hero-grad">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 dot-grid opacity-30"
      />
      <div className="container relative py-16 md:py-24">
        {breadcrumbs && (
          <nav className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-brand-700/70">
            <Link href="/" className="hover:text-brand-900">
              Bosh sahifa
            </Link>
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <Icon name="ChevronRight" className="h-3 w-3" />
                {b.href ? (
                  <Link href={b.href} className="hover:text-brand-900">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-brand-800">{b.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <div className="max-w-3xl">
          {badge && (
            <span className="chip">
              <Icon name="Sparkles" className="h-3.5 w-3.5" />
              {badge}
            </span>
          )}
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-brand-900 sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-base text-brand-700/80 sm:text-lg">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
