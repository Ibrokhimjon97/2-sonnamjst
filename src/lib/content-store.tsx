"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { SiteContent } from "@/types/content";
import { defaultContent } from "@/lib/default-content";

const STORAGE_KEY = "namjst:site-content:v1";
const PUBLISHED_KEY = "namjst:published:v1";

type Setter<T> = (value: T) => T;

type ContentStore = {
  content: SiteContent;
  draftDirty: boolean;
  isAdmin: boolean;
  isEditing: boolean;
  selectedPath: string | null;
  setSelectedPath: (path: string | null) => void;
  setEditing: (editing: boolean) => void;
  setIsAdmin: (v: boolean) => void;
  /** Update arbitrary path (dot notation) inside content tree */
  updateAt: <T = unknown>(path: string, updater: T | Setter<T>) => void;
  /** Replace whole content */
  replaceContent: (content: SiteContent) => void;
  /** Reset to default */
  reset: () => void;
  /** Persist current draft as published version */
  publish: () => void;
  /** Discard draft, revert to last published */
  discard: () => void;
};

const Ctx = createContext<ContentStore | null>(null);

function getByPath(obj: any, path: string): any {
  return path.split(".").reduce((acc, key) => {
    if (acc == null) return undefined;
    const m = key.match(/^(.+?)\[(\d+)\]$/);
    if (m) {
      return acc[m[1]]?.[Number(m[2])];
    }
    return acc[key];
  }, obj);
}

function setByPath(obj: any, path: string, value: any): any {
  const keys: Array<{ key: string; index?: number }> = path
    .split(".")
    .map((k) => {
      const m = k.match(/^(.+?)\[(\d+)\]$/);
      return m ? { key: m[1], index: Number(m[2]) } : { key: k };
    });

  const clone: any = Array.isArray(obj) ? [...obj] : { ...obj };
  let cursor = clone;
  for (let i = 0; i < keys.length - 1; i++) {
    const { key, index } = keys[i];
    if (index !== undefined) {
      cursor[key] = Array.isArray(cursor[key]) ? [...cursor[key]] : [];
      cursor[key][index] =
        cursor[key][index] != null
          ? Array.isArray(cursor[key][index])
            ? [...cursor[key][index]]
            : { ...cursor[key][index] }
          : {};
      cursor = cursor[key][index];
    } else {
      cursor[key] =
        cursor[key] != null
          ? Array.isArray(cursor[key])
            ? [...cursor[key]]
            : { ...cursor[key] }
          : {};
      cursor = cursor[key];
    }
  }
  const last = keys[keys.length - 1];
  if (last.index !== undefined) {
    cursor[last.key] = Array.isArray(cursor[last.key])
      ? [...cursor[last.key]]
      : [];
    cursor[last.key][last.index] = value;
  } else {
    cursor[last.key] = value;
  }
  return clone;
}

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [published, setPublished] = useState<SiteContent>(defaultContent);
  const [draftDirty, setDraftDirty] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditing, setEditing] = useState(false);
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const initRef = useRef(false);

  // Load from localStorage on mount
  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;
    try {
      const pubRaw = localStorage.getItem(PUBLISHED_KEY);
      const pub = pubRaw ? JSON.parse(pubRaw) : defaultContent;
      setPublished(pub);

      const draftRaw = localStorage.getItem(STORAGE_KEY);
      const draft = draftRaw ? JSON.parse(draftRaw) : pub;
      setContent(draft);
      setDraftDirty(JSON.stringify(draft) !== JSON.stringify(pub));

      setIsAdmin(localStorage.getItem("namjst:isAdmin") === "true");
    } catch {
      // ignore
    }
  }, []);

  const updateAt = useCallback(<T,>(path: string, updater: T | Setter<T>) => {
    setContent((prev) => {
      const current = getByPath(prev, path);
      const next =
        typeof updater === "function"
          ? (updater as Setter<T>)(current as T)
          : updater;
      const out = setByPath(prev, path, next);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(out));
      } catch {}
      setDraftDirty(true);
      return out;
    });
  }, []);

  const replaceContent = useCallback((next: SiteContent) => {
    setContent(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
    setDraftDirty(true);
  }, []);

  const publish = useCallback(() => {
    setPublished(content);
    try {
      localStorage.setItem(PUBLISHED_KEY, JSON.stringify(content));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch {}
    setDraftDirty(false);
  }, [content]);

  const discard = useCallback(() => {
    setContent(published);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(published));
    } catch {}
    setDraftDirty(false);
  }, [published]);

  const reset = useCallback(() => {
    setContent(defaultContent);
    setPublished(defaultContent);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultContent));
      localStorage.setItem(PUBLISHED_KEY, JSON.stringify(defaultContent));
    } catch {}
    setDraftDirty(false);
  }, []);

  const setAdmin = useCallback((v: boolean) => {
    setIsAdmin(v);
    try {
      localStorage.setItem("namjst:isAdmin", v ? "true" : "false");
    } catch {}
    if (!v) setEditing(false);
  }, []);

  const value = useMemo<ContentStore>(
    () => ({
      content,
      draftDirty,
      isAdmin,
      isEditing,
      selectedPath,
      setSelectedPath,
      setEditing,
      setIsAdmin: setAdmin,
      updateAt,
      replaceContent,
      reset,
      publish,
      discard,
    }),
    [
      content,
      draftDirty,
      isAdmin,
      isEditing,
      selectedPath,
      setAdmin,
      updateAt,
      replaceContent,
      reset,
      publish,
      discard,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useContent() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useContent must be used within ContentProvider");
  return ctx;
}

export function useContentValue<T = unknown>(path: string): T {
  const { content } = useContent();
  return getByPath(content, path) as T;
}
