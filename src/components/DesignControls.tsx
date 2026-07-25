import { moveItem } from "../lib/arrays";
import { downloadResumeJSON } from "../lib/exportImport";
import { useResumeStore } from "../store/useResumeStore";
import type { Resume, SectionKey } from "../types/resume";
import { SectionManagerRows } from "./SectionManager";
import { CollapsibleSection } from "./fields";
import { IconFile } from "./icons";

const ACCENTS = ["#0f766e", "#2563eb", "#4f46e5", "#7c3aed", "#db2777", "#e11d48", "#b45309", "#334155"];

const FONTS = [
  { label: "Sans", value: "Inter, system-ui, sans-serif" },
  { label: "Serif", value: "Georgia, 'Times New Roman', serif" },
  { label: "Display", value: "Fraunces, Georgia, serif" },
];

const DENSITIES = [
  { label: "Compacta", gap: 0.7, line: 1.38 },
  { label: "Normal", gap: 1, line: 1.5 },
  { label: "Amplia", gap: 1.3, line: 1.65 },
];

export default function DesignControls({ resume }: { resume: Resume }) {
  const updateTheme = useResumeStore((s) => s.updateTheme);
  const t = resume.theme;

  const setAccent = (accentColor: string) => updateTheme(resume.id, (th) => ({ ...th, accentColor }));
  const setFont = (fontFamily: string) => updateTheme(resume.id, (th) => ({ ...th, fontFamily }));
  const setDensity = (gap: number, line: number) =>
    updateTheme(resume.id, (th) => ({ ...th, sectionSpacing: gap, lineHeight: line }));

  const activeDensity = DENSITIES.findIndex((d) => Math.abs(d.gap - t.sectionSpacing) < 0.01);

  // --- Gestión de secciones (orden + visibilidad) ---
  const reorderSections = (from: number, to: number) =>
    updateTheme(resume.id, (th) => ({ ...th, sectionOrder: moveItem(th.sectionOrder, from, to) }));

  const toggleHidden = (key: SectionKey) =>
    updateTheme(resume.id, (th) => ({
      ...th,
      hiddenSections: th.hiddenSections.includes(key)
        ? th.hiddenSections.filter((k) => k !== key)
        : [...th.hiddenSections, key],
    }));

  return (
    <CollapsibleSection title="Diseño del CV">
      {/* Color de acento */}
      <div className="field">
        <label>Color de acento</label>
        <div className="swatch-row">
          {ACCENTS.map((c) => (
            <button
              key={c}
              className={`swatch ${t.accentColor.toLowerCase() === c ? "active" : ""}`}
              style={{ background: c }}
              onClick={() => setAccent(c)}
              title={c}
              type="button"
              aria-label={`Color ${c}`}
            />
          ))}
          <label className="swatch custom" title="Color personalizado">
            <input type="color" value={t.accentColor} onChange={(e) => setAccent(e.target.value)} />
            +
          </label>
        </div>
      </div>

      {/* Tipografía */}
      <div className="field">
        <label>Tipografía</label>
        <div className="segmented">
          {FONTS.map((f) => (
            <button
              key={f.value}
              className={t.fontFamily === f.value ? "active" : ""}
              onClick={() => setFont(f.value)}
              type="button"
              style={{ fontFamily: f.value }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Densidad */}
      <div className="field">
        <label>Densidad</label>
        <div className="segmented">
          {DENSITIES.map((d, i) => (
            <button
              key={d.label}
              className={activeDensity === i ? "active" : ""}
              onClick={() => setDensity(d.gap, d.line)}
              type="button"
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Secciones: orden y visibilidad */}
      <div className="field" style={{ marginBottom: 8 }}>
        <label>Secciones (arrastra para ordenar · marca para mostrar)</label>
        <SectionManagerRows
          order={t.sectionOrder}
          hidden={t.hiddenSections}
          onReorder={reorderSections}
          onToggle={toggleHidden}
        />
      </div>

      {/* Exportar */}
      <button className="btn btn-sm" style={{ width: "100%", justifyContent: "center" }} onClick={() => downloadResumeJSON(resume)}>
        <IconFile size={15} /> Exportar este CV (JSON)
      </button>
    </CollapsibleSection>
  );
}
