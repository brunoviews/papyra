import { useState, type ReactNode } from "react";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { IconArrowDown, IconArrowUp, IconChevronRight, IconGrip, IconPlus, IconTrash } from "./icons";

// --- Campos de formulario reutilizables ---

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}

export function TextField({ label, value, onChange, placeholder, type = "text" }: TextFieldProps) {
  return (
    <div className="field">
      <label>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

interface TextAreaProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
}

export function TextArea({ label, value, onChange, placeholder, hint }: TextAreaProps) {
  return (
    <div className="field">
      <label>{label}</label>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      {hint && <span className="field-hint">{hint}</span>}
    </div>
  );
}

export function CheckboxField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="checkbox-field">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  );
}

export function FieldRow({ children }: { children: ReactNode }) {
  return <div className="field-row">{children}</div>;
}

// --- Sección plegable de nivel superior ---

export function CollapsibleSection({
  title,
  count,
  children,
  defaultOpen = true,
}: {
  title: string;
  count?: number;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="card-section">
      <button className="section-header" onClick={() => setOpen((o) => !o)} type="button">
        <IconChevronRight size={18} className={`chevron ${open ? "open" : ""}`} />
        <h3>{title}</h3>
        {count !== undefined && count > 0 && <span className="section-count">{count}</span>}
      </button>
      {open && <div className="section-body">{children}</div>}
    </section>
  );
}

// --- Lista ordenable con dnd-kit ---

export function SortableList({
  ids,
  onReorder,
  children,
}: {
  ids: string[];
  onReorder: (from: number, to: number) => void;
  children: ReactNode;
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const from = ids.indexOf(String(active.id));
    const to = ids.indexOf(String(over.id));
    if (from !== -1 && to !== -1) onReorder(from, to);
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        {children}
      </SortableContext>
      <DragOverlay />
    </DndContext>
  );
}

// --- Entrada repetible (una tarjeta ordenable con controles) ---

interface RepeatableItemProps {
  id: string;
  title: string;
  index: number;
  count: number;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRemove: () => void;
  children: ReactNode;
}

export function RepeatableItem({
  id,
  title,
  index,
  count,
  onMoveUp,
  onMoveDown,
  onRemove,
  children,
}: RepeatableItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.55 : 1,
    zIndex: isDragging ? 5 : undefined,
    position: "relative" as const,
  };

  return (
    <div ref={setNodeRef} style={style} className={`rep-item ${isDragging ? "dragging" : ""}`}>
      <div className="rep-item-head">
        <button
          className="drag-handle"
          title="Arrastra para reordenar"
          aria-label="Reordenar"
          type="button"
          {...attributes}
          {...listeners}
        >
          <IconGrip size={16} />
        </button>
        <span className="rep-item-title">{title || "Sin título"}</span>
        <div className="rep-item-controls">
          <button className="icon-btn" onClick={onMoveUp} disabled={index === 0} title="Subir" type="button">
            <IconArrowUp size={15} />
          </button>
          <button
            className="icon-btn"
            onClick={onMoveDown}
            disabled={index === count - 1}
            title="Bajar"
            type="button"
          >
            <IconArrowDown size={15} />
          </button>
          <button className="icon-btn danger" onClick={onRemove} title="Eliminar" type="button">
            <IconTrash size={15} />
          </button>
        </div>
      </div>
      <div className="rep-item-body">{children}</div>
    </div>
  );
}

// Fila ordenable compacta (para gestionar el orden de las secciones).
export function SortableRow({ id, children }: { id: string; children: ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
    position: "relative" as const,
    zIndex: isDragging ? 5 : undefined,
  };
  return (
    <div ref={setNodeRef} style={style} className={`sortable-row ${isDragging ? "dragging" : ""}`}>
      <button
        className="drag-handle"
        type="button"
        aria-label="Reordenar"
        {...attributes}
        {...listeners}
      >
        <IconGrip size={15} />
      </button>
      {children}
    </div>
  );
}

// Botón para añadir una entrada nueva a una sección.
export function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button className="add-entry-btn" onClick={onClick} type="button">
      <IconPlus size={15} /> {label}
    </button>
  );
}
