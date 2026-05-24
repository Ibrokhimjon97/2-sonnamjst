import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string, locale: string = "uz-UZ") {
  try {
    const d = new Date(date);
    return d.toLocaleDateString(locale, {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return date;
  }
}

export function uid(prefix: string = "id") {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}-${Date.now().toString(36).slice(-4)}`;
}

export function slugify(value: string) {
  const map: Record<string, string> = {
    "ʻ": "", "'": "", "`": "",
    "ў": "u", "Ў": "u", "ҳ": "h", "Ҳ": "h",
    "қ": "q", "Қ": "q", "ғ": "g", "Ғ": "g",
    "ё": "yo", "ю": "yu", "я": "ya", "ч": "ch",
    "ш": "sh", "щ": "sh", "ъ": "", "ь": "",
    "э": "e", "ж": "j", "ц": "ts", "й": "y",
    "у": "u", "к": "k", "е": "e", "н": "n",
    "г": "g", "з": "z", "х": "x", "ф": "f",
    "ы": "i", "в": "v", "а": "a", "п": "p",
    "р": "r", "о": "o", "л": "l", "д": "d",
    "и": "i", "т": "t", "б": "b",
    "м": "m", "с": "s",
  };
  return value
    .toLowerCase()
    .split("")
    .map((c) => map[c] ?? c)
    .join("")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
