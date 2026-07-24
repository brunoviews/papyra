import { useNavigate } from "react-router-dom";
import { useResumeStore } from "../store/useResumeStore";
import { createSampleResume } from "../lib/defaults";
import type { Resume } from "../types/resume";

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
    const resume = createSampleResume();
    const imported = importResume(resume);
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
      <div className="dash-head">
        <div>
          <h1>Mis currículums</h1>
          <p>
            {resumes.length === 0
              ? "Crea tu primer CV — se guarda solo en este navegador."
              : `${resumes.length} ${resumes.length === 1 ? "CV guardado" : "CVs guardados"} en este navegador.`}
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {resumes.length > 0 && (
            <button className="btn" onClick={handleCreateSample}>
              CV de ejemplo
            </button>
          )}
          <button className="btn btn-primary" onClick={handleCreate}>
            + Nuevo CV
          </button>
        </div>
      </div>

      {resumes.length === 0 ? (
        <div className="empty-state">
          <h2>Aún no tienes ningún CV</h2>
          <p style={{ marginBottom: 24 }}>
            Empieza desde cero o carga un ejemplo para ver cómo funciona.
          </p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
            <button className="btn btn-primary" onClick={handleCreate}>
              + Crear CV en blanco
            </button>
            <button className="btn" onClick={handleCreateSample}>
              Cargar CV de ejemplo
            </button>
          </div>
        </div>
      ) : (
        <div className="cv-grid">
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
                <button
                  className="btn btn-sm"
                  onClick={() => navigate(`/editor/${r.id}`)}
                >
                  Editar
                </button>
                <button className="btn btn-sm btn-ghost" onClick={() => duplicateResume(r.id)}>
                  Duplicar
                </button>
                <button className="btn btn-sm btn-ghost" onClick={() => handleRename(r)}>
                  Renombrar
                </button>
                <button
                  className="btn btn-sm btn-ghost btn-danger"
                  onClick={() => handleDelete(r)}
                  style={{ marginLeft: "auto" }}
                >
                  Borrar
                </button>
              </div>
            </div>
          ))}
          <div className="cv-card new" onClick={handleCreate}>
            <div>
              <div className="plus">+</div>
              Nuevo CV
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
