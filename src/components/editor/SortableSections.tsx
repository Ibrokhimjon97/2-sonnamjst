"use client";

import { useEffect, useState } from "react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useContent } from "@/lib/content-store";
import { Icon } from "@/components/ui/Icon";

const STORAGE_KEY = "namjst:home-sections-order";

type SectionDef = {
  id: string;
  label: string;
  render: () => React.ReactNode;
};

export function SortableSections({ sections }: { sections: SectionDef[] }) {
  const { isEditing } = useContent();
  const [order, setOrder] = useState<string[]>(() => sections.map((s) => s.id));
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        // ensure all sections exist; new sections appended at end
        const valid = parsed.filter((id) => sections.find((s) => s.id === id));
        for (const s of sections) if (!valid.includes(s.id)) valid.push(s.id);
        setOrder(valid);
      }
    } catch {}
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
    } catch {}
  }, [order, hydrated]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  );

  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    setOrder((cur) => {
      const oldIndex = cur.indexOf(String(active.id));
      const newIndex = cur.indexOf(String(over.id));
      return arrayMove(cur, oldIndex, newIndex);
    });
  };

  const ordered = order
    .map((id) => sections.find((s) => s.id === id))
    .filter(Boolean) as SectionDef[];

  if (!isEditing) {
    return (
      <>
        {ordered.map((s) => (
          <div key={s.id}>{s.render()}</div>
        ))}
      </>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={onDragEnd}
    >
      <SortableContext items={order} strategy={verticalListSortingStrategy}>
        {ordered.map((s) => (
          <SortableSection key={s.id} id={s.id} label={s.label}>
            {s.render()}
          </SortableSection>
        ))}
      </SortableContext>
    </DndContext>
  );
}

function SortableSection({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-end p-3 sm:p-5">
        <button
          type="button"
          {...attributes}
          {...listeners}
          className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-brand-900/95 px-3 py-1.5 text-[11px] font-medium text-white shadow-lg ring-1 ring-white/10 hover:bg-brand-800"
          title="Bu bo'limni surib joyini almashtiring"
        >
          <Icon name="GripVertical" className="h-3.5 w-3.5" />
          {label}
        </button>
      </div>
      <div className="ring-2 ring-transparent transition data-[editing=true]:ring-brand-200">
        {children}
      </div>
    </div>
  );
}
