import type { SectionKey } from "../types/resume";
import { SortableList, SortableRow } from "./fields";
import { SECTION_LABELS } from "./preview/render";

// Lista de secciones fijas: se reordenan (drag) y se muestran/ocultan (checkbox).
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
        {order.map((key) => {
          const visible = !hidden.includes(key);
          return (
            <SortableRow id={key} key={key}>
              <label className={`section-row ${visible ? "" : "off"}`}>
                <span className="section-row-name">{SECTION_LABELS[key]}</span>
                <input type="checkbox" checked={visible} onChange={() => onToggle(key)} />
              </label>
            </SortableRow>
          );
        })}
      </SortableList>
    </div>
  );
}
