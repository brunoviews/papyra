import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useResumeStore } from "../store/useResumeStore";
import { createSampleResume } from "../lib/defaults";
import { readResumeFile } from "../lib/exportImport";
import type { Resume } from "../types/resume";
import Modal from "../components/Modal";
import { IconCopy, IconEdit, IconFile, IconPlus, IconShield, IconTag, IconTrash } from "../components/icons";

function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function Dashboard() {
  const navigate = useNavigate();
  const resumes = useResumeStore((s) => s.resumes);
  const addResume = useResumeStore((s) => s.addResume);
  const duplicateResume = useResumeStore((s) => s.duplicateResume);
  const deleteResume = useResumeStore((s) => s.deleteResume);
  const renameResume = useResumeStore((s) => s.renameResume);
  const importResume = useResumeStore((s) => s.importResume);

  // Diálogos (sin alerts nativos).
  const [renaming, setRenaming] = useState<Resume | null>(null);
  const [nameDraft, setNameDraft] = useState("");
  const [deleting, setDeleting] = useState<Resume | null>(null);
  const [importError, setImportError] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const parsed = await readResumeFile(file);
    if (!parsed) {
      setImportError(true);
      return;
    }
    const imported = importResume(parsed);
    navigate(`/editor/${imported.id}`);
  };

  const handleCreate = () => {
    const resume = addResume();
    navigate(`/editor/${resume.id}`);
  };

  const handleCreateSample = () => {
    const imported = importResume(createSampleResume());
    navigate(`/editor/${imported.id}`);
  };

  const openRename = (r: Resume) => {
    setNameDraft(r.name);
    setRenaming(r);
  };

  const confirmRename = () => {
    if (renaming && nameDraft.trim()) renameResume(renaming.id, nameDraft.trim());
    setRenaming(null);
  };

  const confirmDelete = () => {
    if (deleting) deleteResume(deleting.id);
    setDeleting(null);
  };

  return (
    <div className="container">
      <div className="dash-hero animate-in">
        <span className="dash-eyebrow">
          <IconShield size={14} /> Todo se queda en tu navegador
        </span>
        <h1>Tus currículums</h1>
        <p>
          {resumes.length === 0
            ? "Crea currículums ilimitados, edítalos con calma y expórtalos cuando quieras. Sin cuentas, sin límites, sin coste."
            : `Tienes ${resumes.length} ${resumes.length === 1 ? "currículum guardado" : "currículums guardados"} en este dispositivo.`}
        </p>
        <div className="dash-actions">
          <button className="btn btn-primary" onClick={handleCreate}>
            <IconPlus size={16} /> Nuevo currículum
          </button>
          <button className="btn" onClick={handleCreateSample}>
            <IconFile size={16} /> Empezar con un ejemplo
          </button>
          <button className="btn" onClick={() => fileRef.current?.click()}>
            Importar JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImport}
            style={{ display: "none" }}
          />
        </div>
      </div>

      {resumes.length === 0 ? (
        <div className="empty-state animate-in">
          <div className="empty-mark">
            <IconFile size={30} />
          </div>
          <h2>Aún no tienes ningún currículum</h2>
          <p>Empieza desde cero o carga un ejemplo para ver cómo funciona.</p>
          <div className="empty-actions">
            <button className="btn btn-primary" onClick={handleCreate}>
              <IconPlus size={16} /> Crear en blanco
            </button>
            <button className="btn" onClick={handleCreateSample}>
              <IconFile size={16} /> Cargar ejemplo
            </button>
          </div>
        </div>
      ) : (
        <div className="cv-grid stagger">
          {resumes.map((r) => (
            <div key={r.id} className="cv-card">
              <div className="cv-card-body" onClick={() => navigate(`/editor/${r.id}`)}>
                <div className="cv-card-title">{r.name}</div>
                <div className="cv-card-name">
                  {r.content.basics.fullName || "Sin nombre en el CV"}
                  {r.content.basics.headline ? ` · ${r.content.basics.headline}` : ""}
                </div>
                <div className="cv-card-meta">Editado el {formatDate(r.updatedAt)}</div>
              </div>
              <div className="cv-card-actions">
                <button className="btn btn-sm" onClick={() => navigate(`/editor/${r.id}`)}>
                  <IconEdit size={14} /> Editar
                </button>
                <button className="icon-btn" title="Duplicar" onClick={() => duplicateResume(r.id)}>
                  <IconCopy size={15} />
                </button>
                <button className="icon-btn" title="Renombrar" onClick={() => openRename(r)}>
                  <IconTag size={15} />
                </button>
                <button
                  className="icon-btn danger"
                  title="Borrar"
                  onClick={() => setDeleting(r)}
                  style={{ marginLeft: "auto" }}
                >
                  <IconTrash size={15} />
                </button>
              </div>
            </div>
          ))}
          <div className="cv-card new" onClick={handleCreate}>
            <span className="plus">
              <IconPlus size={22} />
            </span>
            Nuevo currículum
          </div>
        </div>
      )}

      {/* Renombrar */}
      <Modal
        open={!!renaming}
        onClose={() => setRenaming(null)}
        title="Renombrar currículum"
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setRenaming(null)}>
              Cancelar
            </button>
            <button className="btn btn-primary" onClick={confirmRename} disabled={!nameDraft.trim()}>
              Guardar
            </button>
          </>
        }
      >
        <div className="field" style={{ marginBottom: 0 }}>
          <label>Nombre</label>
          <input
            autoFocus
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && confirmRename()}
            placeholder="Mi CV para diseño"
          />
        </div>
      </Modal>

      {/* Borrar */}
      <Modal
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="Borrar currículum"
        footer={
          <>
            <button className="btn btn-ghost" onClick={() => setDeleting(null)}>
              Cancelar
            </button>
            <button className="btn btn-danger" onClick={confirmDelete}>
              <IconTrash size={15} /> Borrar
            </button>
          </>
        }
      >
        <p style={{ margin: 0, color: "var(--text-muted)" }}>
          ¿Seguro que quieres borrar <strong style={{ color: "var(--text)" }}>{deleting?.name}</strong>? Esta
          acción no se puede deshacer.
        </p>
      </Modal>

      {/* Error al importar */}
      <Modal
        open={importError}
        onClose={() => setImportError(false)}
        title="No se pudo importar"
        footer={
          <button className="btn btn-primary" onClick={() => setImportError(false)}>
            Entendido
          </button>
        }
      >
        <p style={{ margin: 0, color: "var(--text-muted)" }}>
          El archivo no es un CV de Papyra válido. Asegúrate de seleccionar un JSON exportado desde esta app.
        </p>
      </Modal>
    </div>
  );
}
