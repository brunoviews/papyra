import { useParams, useNavigate } from "react-router-dom";
import { useResumeStore } from "../store/useResumeStore";
import type { Basics } from "../types/resume";

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const resume = useResumeStore((s) => s.resumes.find((r) => r.id === id));
  const renameResume = useResumeStore((s) => s.renameResume);
  const updateContent = useResumeStore((s) => s.updateContent);

  if (!resume) {
    return (
      <div className="container">
        <div className="empty-state">
          <h2>CV no encontrado</h2>
          <p style={{ marginBottom: 20 }}>
            Puede que lo hayas borrado o que la URL no sea válida.
          </p>
          <button className="btn btn-primary" onClick={() => navigate("/")}>
            Volver a mis CVs
          </button>
        </div>
      </div>
    );
  }

  const basics = resume.content.basics;

  const setBasic = (patch: Partial<Basics>) => {
    updateContent(resume.id, (c) => ({ ...c, basics: { ...c.basics, ...patch } }));
  };

  return (
    <>
      <div className="editor-topbar">
        <button className="btn btn-sm btn-ghost" onClick={() => navigate("/")}>
          ← Mis CVs
        </button>
        <input
          className="editor-name-input"
          value={resume.name}
          onChange={(e) => renameResume(resume.id, e.target.value)}
          aria-label="Nombre del CV"
        />
        <span style={{ fontSize: 12, color: "var(--text-faint)" }}>
          Guardado automáticamente
        </span>
        <div className="editor-spacer" />
      </div>

      <div className="container">
        <div className="card-section">
          <h3>Datos personales</h3>
          <div className="field">
            <label>Nombre completo</label>
            <input
              value={basics.fullName}
              onChange={(e) => setBasic({ fullName: e.target.value })}
              placeholder="Ana García López"
            />
          </div>
          <div className="field">
            <label>Titular profesional</label>
            <input
              value={basics.headline}
              onChange={(e) => setBasic({ headline: e.target.value })}
              placeholder="Desarrolladora Full-Stack"
            />
          </div>
          <div className="field-row">
            <div className="field">
              <label>Email</label>
              <input
                value={basics.email}
                onChange={(e) => setBasic({ email: e.target.value })}
                placeholder="ana@email.com"
              />
            </div>
            <div className="field">
              <label>Teléfono</label>
              <input
                value={basics.phone}
                onChange={(e) => setBasic({ phone: e.target.value })}
                placeholder="+34 600 123 456"
              />
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label>Ubicación</label>
              <input
                value={basics.location}
                onChange={(e) => setBasic({ location: e.target.value })}
                placeholder="Madrid, España"
              />
            </div>
            <div className="field">
              <label>Sitio web</label>
              <input
                value={basics.website}
                onChange={(e) => setBasic({ website: e.target.value })}
                placeholder="anagarcia.dev"
              />
            </div>
          </div>
        </div>

        <div className="card-section">
          <h3>Resumen profesional</h3>
          <div className="field">
            <label>Perfil</label>
            <textarea
              value={basics.summary}
              onChange={(e) => setBasic({ summary: e.target.value })}
              placeholder="Breve descripción de tu perfil, experiencia y objetivos."
            />
          </div>
        </div>

        <div className="notice">
          <strong>Fase 1 completada.</strong> El editor completo (experiencia,
          educación, habilidades, idiomas…), la vista previa en vivo, las
          plantillas y la exportación a PDF llegan en las siguientes fases. Ya
          puedes crear, duplicar, renombrar y borrar CVs — todo se guarda en
          este navegador.
        </div>
      </div>
    </>
  );
}
