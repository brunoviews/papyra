import { useEffect, useRef, useState } from "react";
import { TEMPLATES, type TemplateId } from "./preview/templateCatalog";
import { IconCheck, IconChevronRight } from "./icons";

export default function TemplatePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (template: TemplateId) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const active = TEMPLATES.find((template) => template.id === value) ?? TEMPLATES[0];

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div className="template-picker" ref={rootRef}>
      <button
        className="template-picker-trigger"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className={`template-glyph ${active.id}`} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="template-picker-current">
          <small>Plantilla</small>
          <strong>{active.name}</strong>
        </span>
        <IconChevronRight size={15} className={open ? "template-picker-chevron open" : "template-picker-chevron"} />
      </button>

      {open && (
        <div className="template-picker-menu" role="listbox" aria-label="Plantillas del CV">
          <div className="template-picker-heading">
            <strong>Elige una plantilla</strong>
            <span>El contenido se mantiene intacto</span>
          </div>
          <div className="template-picker-options">
            {TEMPLATES.map((template) => {
              const selected = template.id === active.id;
              return (
                <button
                  key={template.id}
                  className={`template-picker-option ${selected ? "active" : ""}`}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(template.id);
                    setOpen(false);
                  }}
                >
                  <span className={`template-glyph ${template.id}`} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>
                    <strong>{template.name}</strong>
                    <small>{template.description}</small>
                  </span>
                  {selected && <IconCheck size={15} />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
