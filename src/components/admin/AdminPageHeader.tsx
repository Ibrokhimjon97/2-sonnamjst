"use client";

import { Icon } from "@/components/ui/Icon";

export function AdminPageHeader({
  title,
  description,
  icon = "Sparkles",
  actions,
}: {
  title: string;
  description?: string;
  icon?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div className="flex items-start gap-4">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700">
          <Icon name={icon} className="h-6 w-6" />
        </span>
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-900">
            {title}
          </h1>
          {description && (
            <p className="mt-1 max-w-xl text-sm text-brand-700/70">
              {description}
            </p>
          )}
        </div>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
