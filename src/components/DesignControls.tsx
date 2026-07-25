import { moveItem } from "../lib/arrays";
import { downloadResumeJSON } from "../lib/exportImport";
import { RESUME_PALETTES } from "../lib/resumePalettes";
import { useResumeStore } from "../store/useResumeStore";
import type { Resume, SectionKey } from "../types/resume";
import { ColumnSectionManager, SectionManagerRows } from "./SectionManager";
import { CollapsibleSection } from "./fields";
import { IconFile } from "./icons";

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

  const setColumns = (leftSections: SectionKey[], rightSections: SectionKey[]) =>
    updateTheme(resume.id, (th) => ({ ...th, leftSections, rightSections }));

  const twoColumns = t.template === "modern" || t.template === "executive";

  return (
    <CollapsibleSection title="Diseño del CV">
      {/* Paleta completa del CV */}
      <div className="field">
        <label>Paleta de color</label>
        <div className="swatch-row">
          {RESUME_PALETTES.map((palette) => (
            <button
              key={palette.accent}
              className={`swatch ${t.accentColor.toLowerCase() === palette.accent ? "active" : ""}`}
              style={{
                background: `linear-gradient(135deg, ${palette.accentSoft} 0 34%, ${palette.accent} 34% 67%, ${palette.sidebar} 67%)`,
                color: palette.accent,
              }}
              onClick={() => setAccent(palette.accent)}
              title={palette.name}
              type="button"
              aria-label={`Paleta ${palette.name}`}
            />
          ))}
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

      {/* Secciones: orden, columnas y visibilidad */}
      <div className="field" style={{ marginBottom: 8 }}>
        {twoColumns ? (
          <>
            <label>Secciones (arrastra entre columnas · marca para mostrar)</label>
            <ColumnSectionManager
              left={t.leftSections}
              right={t.rightSections}
              hidden={t.hiddenSections}
              leftTitle="Columna izquierda"
              rightTitle="Columna derecha"
              onChange={setColumns}
              onToggle={toggleHidden}
            />
          </>
        ) : (
          <>
            <label>Secciones (arrastra para ordenar · marca para mostrar)</label>
            <SectionManagerRows
              order={t.sectionOrder}
              hidden={t.hiddenSections}
              onReorder={reorderSections}
              onToggle={toggleHidden}
            />
          </>
        )}
      </div>

      {/* Exportar */}
      <button className="btn btn-sm" style={{ width: "100%", justifyContent: "center" }} onClick={() => downloadResumeJSON(resume)}>
        <IconFile size={15} /> Exportar este CV (JSON)
      </button>
    </CollapsibleSection>
  );
}
