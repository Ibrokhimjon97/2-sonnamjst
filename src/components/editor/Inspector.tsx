"use client";

import { useContent } from "@/lib/content-store";
import { Icon, COMMON_ICONS } from "@/components/ui/Icon";

function readPath(obj: any, path: string): unknown {
  return path.split(".").reduce((acc, key) => {
    if (acc == null) return undefined;
    const m = key.match(/^(.+?)\[(\d+)\]$/);
    if (m) return acc[m[1]]?.[Number(m[2])];
    return acc[key];
  }, obj);
}

export function Inspector() {
  const { content, isEditing, selectedPath, setSelectedPath, updateAt } =
    useContent();
  if (!isEditing || !selectedPath) return null;

  const value = readPath(content, selectedPath);
  const isImage = typeof value === "string" && /\.(jpg|jpeg|png|webp|gif|svg)|unsplash|pixabay|http/i.test(value);
  const looksLikeUrl = typeof value === "string" && /^(https?:|\/)/.test(value);

  return (
    <aside className="fixed right-4 top-24 z-50 hidden w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-2xl md:block">
      <div className="flex items-center justify-between border-b border-brand-100 bg-brand-50 px-4 py-3">
        <div>
          <div className="text-[10px] font-medium uppercase tracking-wider text-brand-600/70">
            Inspector
          </div>
          <div className="font-display text-sm font-semibold text-brand-900">
            Element sozlamalari
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSelectedPath(null)}
          className="rounded-full p-1.5 text-brand-700 hover:bg-brand-100"
        >
          <Icon name="X" className="h-4 w-4" />
        </button>
      </div>

      <div className="max-h-[calc(100vh-12rem)] overflow-auto p-4 space-y-4">
        <div>
          <div className="label">Yo'lak (path)</div>
          <code className="block rounded-lg bg-brand-50 px-2 py-1.5 text-[11px] text-brand-800">
            {selectedPath}
          </code>
        </div>

        {typeof value === "string" && (
          <div>
            <label className="label">
              {isImage ? "Rasm URL" : "Qiymat"}
            </label>
            <textarea
              className="input resize-y min-h-[80px]"
              value={value}
              onChange={(e) => updateAt(selectedPath, e.target.value)}
            />
            {isImage && (
              <div className="mt-2 overflow-hidden rounded-xl ring-1 ring-brand-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={value} alt="" className="aspect-video w-full object-cover" />
              </div>
            )}
            {looksLikeUrl && (
              <a
                href={value}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-xs text-brand-700 hover:underline"
              >
                <Icon name="ExternalLink" className="h-3 w-3" /> Havolani ochish
              </a>
            )}
          </div>
        )}

        {typeof value === "number" && (
          <div>
            <label className="label">Qiymat (raqam)</label>
            <input
              type="number"
              className="input"
              value={value}
              onChange={(e) => updateAt(selectedPath, Number(e.target.value))}
            />
          </div>
        )}

        {typeof value === "boolean" && (
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={value}
              onChange={(e) => updateAt(selectedPath, e.target.checked)}
            />
            <span className="text-sm">Yoqilgan</span>
          </div>
        )}

        {typeof value === "object" && value !== null && (
          <ObjectInspector
            value={value as Record<string, unknown>}
            basePath={selectedPath}
          />
        )}
      </div>
    </aside>
  );
}

function ObjectInspector({
  value,
  basePath,
}: {
  value: Record<string, unknown>;
  basePath: string;
}) {
  const { updateAt } = useContent();
  return (
    <div className="space-y-3">
      {Object.entries(value).map(([key, v]) => {
        const path = `${basePath}.${key}`;
        if (key === "icon" && typeof v === "string") {
          return (
            <div key={key}>
              <div className="label">{key}</div>
              <select
                className="input"
                value={v}
                onChange={(e) => updateAt(path, e.target.value)}
              >
                {COMMON_ICONS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              <div className="mt-2 flex items-center gap-2 text-sm text-brand-700">
                <Icon name={v} className="h-4 w-4" /> Ko'rinishi
              </div>
            </div>
          );
        }
        if (typeof v === "string") {
          const long = v.length > 60;
          return (
            <div key={key}>
              <div className="label">{key}</div>
              {long ? (
                <textarea
                  className="input resize-y min-h-[70px]"
                  value={v}
                  onChange={(e) => updateAt(path, e.target.value)}
                />
              ) : (
                <input
                  className="input"
                  value={v}
                  onChange={(e) => updateAt(path, e.target.value)}
                />
              )}
            </div>
          );
        }
        if (typeof v === "number") {
          return (
            <div key={key}>
              <div className="label">{key}</div>
              <input
                type="number"
                className="input"
                value={v}
                onChange={(e) => updateAt(path, Number(e.target.value))}
              />
            </div>
          );
        }
        if (Array.isArray(v)) {
          return (
            <div key={key} className="rounded-lg border border-dashed border-brand-100 p-2 text-xs text-brand-700/80">
              <div className="mb-1 font-medium">{key} ({v.length})</div>
              <div>Ushbu massivni admin paneldagi ro'yxatdan tahrirlang.</div>
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}
