"use client";

import { useEffect } from "react";
import { useContent } from "@/lib/content-store";

export function EditModeBodyClass() {
  const { isEditing } = useContent();

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (isEditing) {
      document.body.classList.add("edit-mode");
    } else {
      document.body.classList.remove("edit-mode");
    }
  }, [isEditing]);

  return null;
}
