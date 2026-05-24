"use client";

import {
  forwardRef,
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import { useContent } from "@/lib/content-store";
import { cn } from "@/lib/utils";

type EditableTextProps = {
  path: string;
  as?: ElementType;
  multiline?: boolean;
  className?: string;
  placeholder?: string;
  children?: ReactNode;
  fallback?: string;
};

/**
 * Inline-editable text. When edit mode is on, clicking enables contentEditable.
 * Path is dot-notation into the content tree (e.g. "hero.title", "programs[2].title").
 */
export const EditableText = forwardRef<HTMLElement, EditableTextProps>(
  function EditableText(
    {
      path,
      as: Tag = "span",
      multiline = false,
      className,
      placeholder = "Matn kiriting...",
      fallback = "",
    },
    ref,
  ) {
    const { content, isEditing, updateAt, setSelectedPath, selectedPath } =
      useContent();
    const value = readPath(content, path) as string | undefined;
    const display = value ?? fallback;
    const elRef = useRef<HTMLElement | null>(null);
    const [editingNow, setEditingNow] = useState(false);

    // Sync DOM content when value changes externally (and not currently editing)
    useEffect(() => {
      if (!editingNow && elRef.current && elRef.current.textContent !== display) {
        elRef.current.textContent = display ?? "";
      }
    }, [display, editingNow]);

    const onClick = (e: React.MouseEvent) => {
      if (!isEditing) return;
      e.stopPropagation();
      setSelectedPath(path);
      setEditingNow(true);
      requestAnimationFrame(() => {
        elRef.current?.focus();
        // place caret at end
        const sel = window.getSelection();
        if (sel && elRef.current) {
          const range = document.createRange();
          range.selectNodeContents(elRef.current);
          range.collapse(false);
          sel.removeAllRanges();
          sel.addRange(range);
        }
      });
    };

    const finish = () => {
      if (!editingNow) return;
      const next = elRef.current?.innerText ?? "";
      setEditingNow(false);
      if (next !== display) {
        updateAt(path, next);
      }
    };

    const onKeyDown = (e: React.KeyboardEvent) => {
      if (!multiline && e.key === "Enter") {
        e.preventDefault();
        elRef.current?.blur();
      }
      if (e.key === "Escape") {
        e.preventDefault();
        setEditingNow(false);
        if (elRef.current) elRef.current.textContent = display ?? "";
        elRef.current?.blur();
      }
    };

    return (
      <Tag
        ref={(el: HTMLElement) => {
          elRef.current = el;
          if (typeof ref === "function") ref(el);
          else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = el;
        }}
        data-editable="text"
        data-editing={editingNow ? "true" : "false"}
        data-selected={isEditing && selectedPath === path ? "true" : "false"}
        data-path={path}
        contentEditable={isEditing && editingNow}
        suppressContentEditableWarning
        onClick={onClick}
        onBlur={finish}
        onKeyDown={onKeyDown}
        className={cn(
          className,
          isEditing && "transition outline-none",
          !display && "text-brand-700/40",
        )}
      >
        {display || (isEditing ? placeholder : "")}
      </Tag>
    );
  },
);

type EditableImageProps = {
  path: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  fallback?: string;
};

export function EditableImage({
  path,
  alt = "",
  className,
  imgClassName,
  fallback = "",
}: EditableImageProps) {
  const { content, isEditing, updateAt, setSelectedPath, selectedPath } =
    useContent();
  const src = (readPath(content, path) as string) || fallback;

  const onChangeImage = () => {
    if (!isEditing) return;
    const nextUrl = window.prompt("Yangi rasm URL manzilini kiriting:", src);
    if (nextUrl !== null && nextUrl !== src) {
      updateAt(path, nextUrl);
    }
  };

  return (
    <div
      data-editable="image"
      data-path={path}
      data-selected={isEditing && selectedPath === path ? "true" : "false"}
      className={cn("relative", className)}
      onClick={(e) => {
        if (!isEditing) return;
        e.stopPropagation();
        setSelectedPath(path);
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        onChangeImage();
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={cn("h-full w-full object-cover", imgClassName)}
        loading="lazy"
      />
      {isEditing && selectedPath === path ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChangeImage();
          }}
          className="absolute right-3 top-3 rounded-full bg-brand-700/90 px-3 py-1 text-xs font-medium text-white shadow"
        >
          Rasmni almashtirish
        </button>
      ) : null}
    </div>
  );
}

function readPath(obj: any, path: string): unknown {
  return path.split(".").reduce((acc, key) => {
    if (acc == null) return undefined;
    const m = key.match(/^(.+?)\[(\d+)\]$/);
    if (m) return acc[m[1]]?.[Number(m[2])];
    return acc[key];
  }, obj);
}
