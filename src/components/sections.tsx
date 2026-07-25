import { nanoid } from "nanoid";
import { moveItem, removeAt, replaceAt } from "../lib/arrays";
import {
  AddButton,
  CheckboxField,
  FieldRow,
  RepeatableItem,
  SortableList,
  TextArea,
  TextField,
} from "./fields";
import { IconTrash } from "./icons";
import type {
  CertificationItem,
  CustomSection,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  Profile,
  ProjectItem,
  SkillGroup,
  SkillLayout,
} from "../types/resume";

// Hook interno: enlaza una lista con su setter y expone las operaciones comunes.
function useList<T extends { id: string }>(items: T[], onChange: (next: T[]) => void) {
  return {
    ids: items.map((i) => i.id),
    update: (i: number, patch: Partial<T>) => onChange(replaceAt(items, i, { ...items[i], ...patch })),
    remove: (i: number) => onChange(removeAt(items, i)),
    move: (from: number, to: number) => onChange(moveItem(items, from, to)),
    add: (item: T) => onChange([...items, item]),
  };
}

// ---------- Perfiles / redes (dentro de Datos personales) ----------

export function ProfilesEditor({
  items,
  onChange,
}: {
  items: Profile[];
  onChange: (next: Profile[]) => void;
}) {
  const list = useList(items, onChange);
  return (
    <div>
      <SortableList ids={list.ids} onReorder={list.move}>
        {items.map((p, i) => (
          <RepeatableItem
            key={p.id}
            id={p.id}
            title={p.network || "Red social"}
            index={i}
            count={items.length}
            onMoveUp={() => list.move(i, i - 1)}
            onMoveDown={() => list.move(i, i + 1)}
            onRemove={() => list.remove(i)}
          >
            <FieldRow>
              <TextField label="Red" value={p.network} onChange={(v) => list.update(i, { network: v })} placeholder="LinkedIn" />
              <TextField label="URL" value={p.url} onChange={(v) => list.update(i, { url: v })} placeholder="linkedin.com/in/tu-perfil" />
            </FieldRow>
          </RepeatableItem>
        ))}
      </SortableList>
      <AddButton label="Añadir red social" onClick={() => list.add({ id: nanoid(), network: "", url: "", label: "" })} />
    </div>
  );
}

// ---------- Experiencia ----------

export function ExperienceEditor({
  items,
  onChange,
}: {
  items: ExperienceItem[];
  onChange: (next: ExperienceItem[]) => void;
}) {
  const list = useList(items, onChange);
  return (
    <div>
      <SortableList ids={list.ids} onReorder={list.move}>
        {items.map((x, i) => (
          <RepeatableItem
            key={x.id}
            id={x.id}
            title={[x.position, x.company].filter(Boolean).join(" · ")}
            index={i}
            count={items.length}
            onMoveUp={() => list.move(i, i - 1)}
            onMoveDown={() => list.move(i, i + 1)}
            onRemove={() => list.remove(i)}
          >
            <FieldRow>
              <TextField label="Puesto" value={x.position} onChange={(v) => list.update(i, { position: v })} placeholder="Desarrolladora Full-Stack" />
              <TextField label="Empresa" value={x.company} onChange={(v) => list.update(i, { company: v })} placeholder="Tech Solutions S.L." />
            </FieldRow>
            <FieldRow>
              <TextField label="Ubicación" value={x.location} onChange={(v) => list.update(i, { location: v })} placeholder="Madrid" />
              <TextField label="Inicio" type="month" value={x.startDate} onChange={(v) => list.update(i, { startDate: v })} />
            </FieldRow>
            <FieldRow>
              <TextField label="Fin" type="month" value={x.current ? "" : x.endDate} onChange={(v) => list.update(i, { endDate: v })} />
              <div className="field" style={{ justifyContent: "flex-end" }}>
                <CheckboxField label="Trabajo actual" checked={x.current} onChange={(v) => list.update(i, { current: v })} />
              </div>
            </FieldRow>
            <TextArea label="Descripción / logros" value={x.summary} onChange={(v) => list.update(i, { summary: v })} placeholder="Una línea por logro. Usa verbos de acción y datos cuando puedas." hint="Cada salto de línea será un punto en el CV." />
          </RepeatableItem>
        ))}
      </SortableList>
      <AddButton
        label="Añadir experiencia"
        onClick={() =>
          list.add({ id: nanoid(), company: "", position: "", location: "", startDate: "", endDate: "", current: false, summary: "" })
        }
      />
    </div>
  );
}

// ---------- Educación ----------

export function EducationEditor({
  items,
  onChange,
}: {
  items: EducationItem[];
  onChange: (next: EducationItem[]) => void;
}) {
  const list = useList(items, onChange);
  return (
    <div>
      <SortableList ids={list.ids} onReorder={list.move}>
        {items.map((x, i) => (
          <RepeatableItem
            key={x.id}
            id={x.id}
            title={[x.degree, x.institution].filter(Boolean).join(" · ")}
            index={i}
            count={items.length}
            onMoveUp={() => list.move(i, i - 1)}
            onMoveDown={() => list.move(i, i + 1)}
            onRemove={() => list.remove(i)}
          >
            <FieldRow>
              <TextField label="Titulación" value={x.degree} onChange={(v) => list.update(i, { degree: v })} placeholder="Grado en Ingeniería Informática" />
              <TextField label="Institución" value={x.institution} onChange={(v) => list.update(i, { institution: v })} placeholder="Universidad Politécnica de Madrid" />
            </FieldRow>
            <FieldRow>
              <TextField label="Área de estudio" value={x.field} onChange={(v) => list.update(i, { field: v })} placeholder="Ingeniería del Software" />
              <TextField label="Ubicación" value={x.location} onChange={(v) => list.update(i, { location: v })} placeholder="Madrid" />
            </FieldRow>
            <FieldRow>
              <TextField label="Inicio" type="month" value={x.startDate} onChange={(v) => list.update(i, { startDate: v })} />
              <TextField label="Fin" type="month" value={x.current ? "" : x.endDate} onChange={(v) => list.update(i, { endDate: v })} />
            </FieldRow>
            <CheckboxField label="En curso" checked={x.current} onChange={(v) => list.update(i, { current: v })} />
            <TextArea label="Detalles (opcional)" value={x.summary} onChange={(v) => list.update(i, { summary: v })} placeholder="Mención, nota media, proyectos destacados…" />
          </RepeatableItem>
        ))}
      </SortableList>
      <AddButton
        label="Añadir formación"
        onClick={() =>
          list.add({ id: nanoid(), institution: "", degree: "", field: "", location: "", startDate: "", endDate: "", current: false, summary: "" })
        }
      />
    </div>
  );
}

// ---------- Habilidades (grupos con elementos anidados) ----------

export function SkillsEditor({
  items,
  onChange,
  layout,
  onLayoutChange,
}: {
  items: SkillGroup[];
  onChange: (next: SkillGroup[]) => void;
  layout: SkillLayout;
  onLayoutChange: (layout: SkillLayout) => void;
}) {
  const list = useList(items, onChange);
  const updateSkillItems = (gi: number, next: SkillGroup["items"]) => list.update(gi, { items: next });

  return (
    <div>
      <div className="skill-layout-selector">
        <span>Presentación</span>
        <div className="skill-layout-chips" role="group" aria-label="Presentación de habilidades">
          {([
            ["chips", "Burbujas"],
            ["dots-vertical", "Puntos verticales"],
            ["dots-horizontal", "Puntos horizontales"],
            ["separator", "Separador |"],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              className={layout === value ? "active" : ""}
              type="button"
              onClick={() => onLayoutChange(value)}
              aria-pressed={layout === value}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <SortableList ids={list.ids} onReorder={list.move}>
        {items.map((g, i) => (
          <RepeatableItem
            key={g.id}
            id={g.id}
            title={g.name || "Grupo de habilidades"}
            index={i}
            count={items.length}
            onMoveUp={() => list.move(i, i - 1)}
            onMoveDown={() => list.move(i, i + 1)}
            onRemove={() => list.remove(i)}
          >
            <TextField label="Nombre del grupo" value={g.name} onChange={(v) => list.update(i, { name: v })} placeholder="Lenguajes y frameworks" />
            <div className="nested-list">
              {g.items.map((s, si) => (
                <div className="nested-row" key={s.id}>
                  <input
                    className="nested-input"
                    value={s.name}
                    onChange={(e) => updateSkillItems(i, replaceAt(g.items, si, { ...s, name: e.target.value }))}
                    placeholder="Habilidad (p. ej. React)"
                  />
                  <input
                    className="nested-input level"
                    value={s.level}
                    onChange={(e) => updateSkillItems(i, replaceAt(g.items, si, { ...s, level: e.target.value }))}
                    placeholder="Nivel (opcional)"
                  />
                  <button className="icon-btn danger" type="button" title="Eliminar" onClick={() => updateSkillItems(i, removeAt(g.items, si))}>
                    <IconTrash size={15} />
                  </button>
                </div>
              ))}
              <AddButton label="Añadir habilidad" onClick={() => updateSkillItems(i, [...g.items, { id: nanoid(), name: "", level: "" }])} />
            </div>
          </RepeatableItem>
        ))}
      </SortableList>
      <AddButton label="Añadir grupo de habilidades" onClick={() => list.add({ id: nanoid(), name: "", items: [] })} />
    </div>
  );
}

// ---------- Proyectos ----------

export function ProjectsEditor({
  items,
  onChange,
}: {
  items: ProjectItem[];
  onChange: (next: ProjectItem[]) => void;
}) {
  const list = useList(items, onChange);
  return (
    <div>
      <SortableList ids={list.ids} onReorder={list.move}>
        {items.map((x, i) => (
          <RepeatableItem
            key={x.id}
            id={x.id}
            title={x.name || "Proyecto"}
            index={i}
            count={items.length}
            onMoveUp={() => list.move(i, i - 1)}
            onMoveDown={() => list.move(i, i + 1)}
            onRemove={() => list.remove(i)}
          >
            <FieldRow>
              <TextField label="Nombre" value={x.name} onChange={(v) => list.update(i, { name: v })} placeholder="Nombre del proyecto" />
              <TextField label="Enlace" value={x.url} onChange={(v) => list.update(i, { url: v })} placeholder="github.com/…" />
            </FieldRow>
            <FieldRow>
              <TextField label="Inicio" type="month" value={x.startDate} onChange={(v) => list.update(i, { startDate: v })} />
              <TextField label="Fin" type="month" value={x.endDate} onChange={(v) => list.update(i, { endDate: v })} />
            </FieldRow>
            <TextArea label="Descripción" value={x.description} onChange={(v) => list.update(i, { description: v })} placeholder="Qué hace el proyecto y tu aportación." />
          </RepeatableItem>
        ))}
      </SortableList>
      <AddButton label="Añadir proyecto" onClick={() => list.add({ id: nanoid(), name: "", description: "", url: "", startDate: "", endDate: "" })} />
    </div>
  );
}

// ---------- Idiomas ----------

export function LanguagesEditor({
  items,
  onChange,
}: {
  items: LanguageItem[];
  onChange: (next: LanguageItem[]) => void;
}) {
  const list = useList(items, onChange);
  return (
    <div>
      <div className="nested-list">
        {items.map((x, i) => (
          <div className="nested-row" key={x.id}>
            <input className="nested-input" value={x.name} onChange={(e) => list.update(i, { name: e.target.value })} placeholder="Idioma (p. ej. Inglés)" />
            <input className="nested-input level" value={x.fluency} onChange={(e) => list.update(i, { fluency: e.target.value })} placeholder="Nivel (p. ej. C1)" />
            <button className="icon-btn danger" type="button" title="Eliminar" onClick={() => list.remove(i)}>
              <IconTrash size={15} />
            </button>
          </div>
        ))}
      </div>
      <AddButton label="Añadir idioma" onClick={() => list.add({ id: nanoid(), name: "", fluency: "" })} />
    </div>
  );
}

// ---------- Certificaciones ----------

export function CertificationsEditor({
  items,
  onChange,
}: {
  items: CertificationItem[];
  onChange: (next: CertificationItem[]) => void;
}) {
  const list = useList(items, onChange);
  return (
    <div>
      <SortableList ids={list.ids} onReorder={list.move}>
        {items.map((x, i) => (
          <RepeatableItem
            key={x.id}
            id={x.id}
            title={x.name || "Certificación"}
            index={i}
            count={items.length}
            onMoveUp={() => list.move(i, i - 1)}
            onMoveDown={() => list.move(i, i + 1)}
            onRemove={() => list.remove(i)}
          >
            <FieldRow>
              <TextField label="Nombre" value={x.name} onChange={(v) => list.update(i, { name: v })} placeholder="AWS Certified Developer" />
              <TextField label="Emisor" value={x.issuer} onChange={(v) => list.update(i, { issuer: v })} placeholder="Amazon Web Services" />
            </FieldRow>
            <FieldRow>
              <TextField label="Fecha" value={x.date} onChange={(v) => list.update(i, { date: v })} placeholder="2024" />
              <TextField label="Enlace" value={x.url} onChange={(v) => list.update(i, { url: v })} placeholder="credly.com/…" />
            </FieldRow>
          </RepeatableItem>
        ))}
      </SortableList>
      <AddButton label="Añadir certificación" onClick={() => list.add({ id: nanoid(), name: "", issuer: "", date: "", url: "" })} />
    </div>
  );
}

// ---------- Secciones personalizadas ----------

export function CustomSectionsEditor({
  items,
  onChange,
}: {
  items: CustomSection[];
  onChange: (next: CustomSection[]) => void;
}) {
  const list = useList(items, onChange);
  const updateEntries = (si: number, next: CustomSection["items"]) => list.update(si, { items: next });

  return (
    <div>
      <SortableList ids={list.ids} onReorder={list.move}>
        {items.map((sec, i) => (
          <RepeatableItem
            key={sec.id}
            id={sec.id}
            title={sec.name || "Sección personalizada"}
            index={i}
            count={items.length}
            onMoveUp={() => list.move(i, i - 1)}
            onMoveDown={() => list.move(i, i + 1)}
            onRemove={() => list.remove(i)}
          >
            <TextField label="Título de la sección" value={sec.name} onChange={(v) => list.update(i, { name: v })} placeholder="Voluntariado, Premios, Publicaciones…" />
            <div className="nested-list">
              {sec.items.map((it, ii) => (
                <div className="nested-entry" key={it.id}>
                  <FieldRow>
                    <TextField label="Título" value={it.title} onChange={(v) => updateEntries(i, replaceAt(sec.items, ii, { ...it, title: v }))} />
                    <TextField label="Subtítulo" value={it.subtitle} onChange={(v) => updateEntries(i, replaceAt(sec.items, ii, { ...it, subtitle: v }))} />
                  </FieldRow>
                  <TextField label="Fecha" value={it.date} onChange={(v) => updateEntries(i, replaceAt(sec.items, ii, { ...it, date: v }))} />
                  <TextArea label="Descripción" value={it.description} onChange={(v) => updateEntries(i, replaceAt(sec.items, ii, { ...it, description: v }))} />
                  <button className="btn btn-sm btn-ghost btn-danger" type="button" onClick={() => updateEntries(i, removeAt(sec.items, ii))}>
                    Eliminar entrada
                  </button>
                </div>
              ))}
              <AddButton label="Añadir entrada" onClick={() => updateEntries(i, [...sec.items, { id: nanoid(), title: "", subtitle: "", date: "", description: "" }])} />
            </div>
          </RepeatableItem>
        ))}
      </SortableList>
      <AddButton label="Añadir sección personalizada" onClick={() => list.add({ id: nanoid(), name: "", items: [] })} />
    </div>
  );
}
