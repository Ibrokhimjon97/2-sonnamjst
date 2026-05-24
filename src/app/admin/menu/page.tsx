"use client";

import { useContent } from "@/lib/content-store";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Icon } from "@/components/ui/Icon";
import { uid } from "@/lib/utils";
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

export default function AdminMenuPage() {
  const { content, updateAt } = useContent();

  const items = content.menu;

  const update = (idx: number, patch: Partial<(typeof items)[number]>) => {
    updateAt(`menu[${idx}]`, { ...items[idx], ...patch });
  };

  const remove = (idx: number) => {
    if (!confirm("Menyu elementini o'chirmoqchimisiz?")) return;
    updateAt(
      "menu",
      items.filter((_, i) => i !== idx),
    );
  };

  const add = () => {
    updateAt("menu", [
      ...items,
      { id: uid("m"), label: "Yangi punkt", href: "/" },
    ]);
  };

  const sensors = useSensors(useSensor(PointerSensor));
  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIdx = items.findIndex((i) => i.id === active.id);
    const newIdx = items.findIndex((i) => i.id === over.id);
    updateAt("menu", arrayMove(items, oldIdx, newIdx));
  };

  return (
    <div>
      <AdminPageHeader
        icon="Menu"
        title="Menyuni boshqarish"
        description="Saytning asosiy menyusini sozlang. Drag-and-drop bilan tartibini almashtiring."
        actions={
          <button onClick={add} className="btn-primary">
            <Icon name="Plus" className="h-4 w-4" />
            Punkt qo'shish
          </button>
        }
      />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={onDragEnd}
      >
        <SortableContext
          items={items.map((i) => i.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {items.map((m, i) => (
              <SortableMenuItem
                key={m.id}
                id={m.id}
                label={m.label}
                href={m.href}
                onUpdate={(patch) => update(i, patch)}
                onRemove={() => remove(i)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}

function SortableMenuItem({
  id,
  label,
  href,
  onUpdate,
  onRemove,
}: {
  id: string;
  label: string;
  href: string;
  onUpdate: (patch: { label?: string; href?: string }) => void;
  onRemove: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      className="card flex items-center gap-3 p-3"
    >
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab rounded-lg p-2 text-brand-700 hover:bg-brand-50"
      >
        <Icon name="GripVertical" className="h-4 w-4" />
      </button>
      <input
        className="input"
        placeholder="Sarlavha"
        value={label}
        onChange={(e) => onUpdate({ label: e.target.value })}
      />
      <input
        className="input"
        placeholder="URL (/about)"
        value={href}
        onChange={(e) => onUpdate({ href: e.target.value })}
      />
      <button
        onClick={onRemove}
        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
      >
        <Icon name="Trash2" className="h-4 w-4" />
      </button>
    </div>
  );
}
