import { useState, type ReactNode } from "react";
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

// --- Hook de reordenación por arrastre (drag & drop nativo, sin dependencias) ---

export function useReorder(onMove: (from: number, to: number) => void) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const handleProps = (index: number) => ({
    draggable: true,
    onDragStart: (e: React.DragEvent) => {
      setDragIndex(index);
      e.dataTransfer.effectAllowed = "move";
    },
    onDragEnd: () => {
      setDragIndex(null);
      setOverIndex(null);
    },
  });

  const zoneProps = (index: number) => ({
    onDragOver: (e: React.DragEvent) => {
      e.preventDefault();
      if (dragIndex !== null) setOverIndex(index);
    },
    onDrop: () => {
      if (dragIndex !== null && dragIndex !== index) onMove(dragIndex, index);
      setDragIndex(null);
      setOverIndex(null);
    },
  });

  return { handleProps, zoneProps, dragIndex, overIndex };
}

// --- Entrada repetible (una tarjeta con controles de mover/borrar) ---

interface RepeatableItemProps {
  title: string;
  index: number;
  count: number;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onRemove: () => void;
  handleProps: React.HTMLAttributes<HTMLElement> & { draggable: boolean };
  zoneProps: React.HTMLAttributes<HTMLElement>;
  isOver?: boolean;
  children: ReactNode;
}

export function RepeatableItem({
  title,
  index,
  count,
  onMoveUp,
  onMoveDown,
  onRemove,
  handleProps,
  zoneProps,
  isOver,
  children,
}: RepeatableItemProps) {
  return (
    <div className={`rep-item ${isOver ? "drag-over" : ""}`} {...zoneProps}>
      <div className="rep-item-head">
        <span className="drag-handle" title="Arrastra para reordenar" {...handleProps}>
          <IconGrip size={16} />
        </span>
        <span className="rep-item-title">{title || "Sin título"}</span>
        <div className="rep-item-controls">
          <button
            className="icon-btn"
            onClick={onMoveUp}
            disabled={index === 0}
            title="Subir"
            type="button"
          >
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

// Botón para añadir una entrada nueva a una sección.
export function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button className="add-entry-btn" onClick={onClick} type="button">
      <IconPlus size={15} /> {label}
    </button>
  );
}
