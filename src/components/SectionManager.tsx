import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { SectionKey } from "../types/resume";
import { SortableList, SortableRow } from "./fields";
import { IconSwitch } from "./icons";
import { SECTION_LABELS } from "./preview/render";

// Fila de sección: nombre + (opcional) cambiar de columna + checkbox de visibilidad.
function Row({
  k,
  hidden,
  onToggle,
  onMoveColumn,
}: {
  k: SectionKey;
  hidden: SectionKey[];
  onToggle: (k: SectionKey) => void;
  onMoveColumn?: (k: SectionKey) => void;
}) {
  const visible = !hidden.includes(k);
  return (
    <SortableRow id={k}>
      <div className={`section-row ${visible ? "" : "off"}`}>
        <span className="section-row-name">{SECTION_LABELS[k]}</span>
        {onMoveColumn && (
          <button
            className="icon-btn ghost"
            type="button"
            title="Mover a la otra columna"
            onClick={() => onMoveColumn(k)}
          >
            <IconSwitch size={14} />
          </button>
        )}
        <input
          type="checkbox"
          checked={visible}
          onChange={() => onToggle(k)}
          title={visible ? "Ocultar" : "Mostrar"}
        />
      </div>
    </SortableRow>
  );
}

// --- Una columna: una sola lista ordenable (plantillas de una columna) ---
export function SectionManagerRows({
  order,
  hidden,
  onReorder,
  onToggle,
}: {
  order: SectionKey[];
  hidden: SectionKey[];
  onReorder: (from: number, to: number) => void;
  onToggle: (key: SectionKey) => void;
}) {
  return (
    <div className="section-manager">
      <SortableList ids={order} onReorder={onReorder}>
        {order.map((key) => (
          <Row k={key} hidden={hidden} onToggle={onToggle} key={key} />
        ))}
      </SortableList>
    </div>
  );
}

// --- Dos columnas: arrastra secciones dentro y entre columnas ---

function Column({
  id,
  title,
  keys,
  hidden,
  onToggle,
  onMoveColumn,
}: {
  id: "left" | "right";
  title: string;
  keys: SectionKey[];
  hidden: SectionKey[];
  onToggle: (k: SectionKey) => void;
  onMoveColumn: (k: SectionKey) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div className="col">
      <div className="col-title">{title}</div>
      <SortableContext items={keys} strategy={verticalListSortingStrategy}>
        <div ref={setNodeRef} className={`col-drop ${isOver ? "over" : ""}`}>
          {keys.map((key) => (
            <Row k={key} hidden={hidden} onToggle={onToggle} onMoveColumn={onMoveColumn} key={key} />
          ))}
          {keys.length === 0 && <div className="col-empty">Suelta aquí</div>}
        </div>
      </SortableContext>
    </div>
  );
}

export function ColumnSectionManager({
  left,
  right,
  hidden,
  leftTitle,
  rightTitle,
  onChange,
  onToggle,
}: {
  left: SectionKey[];
  right: SectionKey[];
  hidden: SectionKey[];
  leftTitle: string;
  rightTitle: string;
  onChange: (left: SectionKey[], right: SectionKey[]) => void;
  onToggle: (key: SectionKey) => void;
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const colOf = (id: string): "left" | "right" | null => {
    if (id === "left" || id === "right") return id;
    if (left.includes(id as SectionKey)) return "left";
    if (right.includes(id as SectionKey)) return "right";
    return null;
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over) return;
    const a = String(active.id) as SectionKey;
    const o = String(over.id);
    const from = colOf(a);
    const to = colOf(o);
    if (!from || !to) return;

    const nextLeft = [...left];
    const nextRight = [...right];
    const src = from === "left" ? nextLeft : nextRight;
    const dst = to === "left" ? nextLeft : nextRight;

    const removeIdx = src.indexOf(a);
    if (removeIdx === -1) return;
    src.splice(removeIdx, 1);

    // Posición de inserción: sobre el ítem apuntado, o al final si es la columna.
    const overIdx = o === to ? dst.length : dst.indexOf(o as SectionKey);
    dst.splice(overIdx < 0 ? dst.length : overIdx, 0, a);

    if (nextLeft.join() === left.join() && nextRight.join() === right.join()) return;
    onChange(nextLeft, nextRight);
  };

  // Botón alternativo (siempre disponible): mueve la sección a la otra columna.
  const moveColumn = (k: SectionKey) => {
    if (left.includes(k)) {
      onChange(left.filter((x) => x !== k), [...right, k]);
    } else {
      onChange([...left, k], right.filter((x) => x !== k));
    }
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <div className="section-columns">
        <Column id="left" title={leftTitle} keys={left} hidden={hidden} onToggle={onToggle} onMoveColumn={moveColumn} />
        <Column id="right" title={rightTitle} keys={right} hidden={hidden} onToggle={onToggle} onMoveColumn={moveColumn} />
      </div>
    </DndContext>
  );
}
