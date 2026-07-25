import { useNavigate } from "react-router-dom";
import { useResumeStore } from "../store/useResumeStore";
import { createSampleResume } from "../lib/defaults";
import type { Resume } from "../types/resume";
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

  const handleCreate = () => {
    const resume = addResume();
    navigate(`/editor/${resume.id}`);
  };

  const handleCreateSample = () => {
    const imported = importResume(createSampleResume());
    navigate(`/editor/${imported.id}`);
  };

  const handleRename = (r: Resume) => {
    const name = window.prompt("Nuevo nombre del CV:", r.name);
    if (name && name.trim()) renameResume(r.id, name.trim());
  };

  const handleDelete = (r: Resume) => {
    if (window.confirm(`¿Eliminar "${r.name}"? Esta acción no se puede deshacer.`)) {
      deleteResume(r.id);
    }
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
                <button className="icon-btn" title="Renombrar" onClick={() => handleRename(r)}>
                  <IconTag size={15} />
                </button>
                <button
                  className="icon-btn danger"
                  title="Borrar"
                  onClick={() => handleDelete(r)}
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
    </div>
  );
}
