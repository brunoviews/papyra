import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useResumeStore } from "../store/useResumeStore";
import type { Basics, ResumeContent } from "../types/resume";
import { CollapsibleSection, TextArea, TextField, FieldRow } from "../components/fields";
import { IconArrowLeft, IconCheck, IconFile } from "../components/icons";
import {
  CertificationsEditor,
  CustomSectionsEditor,
  EducationEditor,
  ExperienceEditor,
  LanguagesEditor,
  ProfilesEditor,
  ProjectsEditor,
  SkillsEditor,
} from "../components/sections";
import ResumePreview from "../components/preview/ResumePreview";
import DesignControls from "../components/DesignControls";
import TemplatePicker from "../components/TemplatePicker";

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const resume = useResumeStore((s) => s.resumes.find((r) => r.id === id));
  const renameResume = useResumeStore((s) => s.renameResume);
  const updateContent = useResumeStore((s) => s.updateContent);
  const updateTheme = useResumeStore((s) => s.updateTheme);

  // En pantallas estrechas se alterna entre editar y previsualizar.
  const [mobileView, setMobileView] = useState<"edit" | "preview">("edit");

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

  const c = resume.content;
  const basics = c.basics;

  const setBasic = (patch: Partial<Basics>) => {
    updateContent(resume.id, (content) => ({ ...content, basics: { ...content.basics, ...patch } }));
  };

  // Setter genérico para cualquier lista de secciones del contenido.
  const setSection = <K extends keyof ResumeContent>(key: K, value: ResumeContent[K]) => {
    updateContent(resume.id, (content) => ({ ...content, [key]: value }));
  };

  const countCustom = c.customSections.reduce((n, s) => n + s.items.length, 0);

  return (
    <>
      <div className="editor-topbar">
        <button className="btn btn-sm btn-ghost" onClick={() => navigate("/")}>
          <IconArrowLeft size={15} /> <span className="editor-back-label">Mis CVs</span>
        </button>
        <input
          className="editor-name-input"
          value={resume.name}
          onChange={(e) => renameResume(resume.id, e.target.value)}
          aria-label="Nombre del CV"
        />
        <span className="save-indicator">
          <IconCheck size={14} /> Guardado
        </span>
        <div className="editor-spacer" />

        <TemplatePicker
          value={resume.theme.template}
          onChange={(template) => updateTheme(resume.id, (theme) => ({ ...theme, template }))}
        />

        <button
          className="btn btn-sm btn-primary pdf-btn"
          onClick={() => window.print()}
          title="Descargar como PDF (imprimir)"
          aria-label="Descargar como PDF"
        >
          <IconFile size={15} /> <span className="pdf-btn-label">PDF</span>
        </button>

        <div className="mobile-view-toggle">
          <button
            className={mobileView === "edit" ? "active" : ""}
            onClick={() => setMobileView("edit")}
            type="button"
          >
            Editar
          </button>
          <button
            className={mobileView === "preview" ? "active" : ""}
            onClick={() => setMobileView("preview")}
            type="button"
          >
            Vista previa
          </button>
        </div>
      </div>

      <div className={`editor-layout show-${mobileView}`}>
        <div className="editor-form">
          <div className="editor-form-inner stagger">
            <DesignControls resume={resume} />

            <CollapsibleSection title="Datos personales">
              <TextField label="Nombre completo" value={basics.fullName} onChange={(v) => setBasic({ fullName: v })} placeholder="Ana García López" />
              <TextField label="Titular profesional" value={basics.headline} onChange={(v) => setBasic({ headline: v })} placeholder="Desarrolladora Full-Stack" />
              <FieldRow>
                <TextField label="Email" value={basics.email} onChange={(v) => setBasic({ email: v })} placeholder="ana@email.com" />
                <TextField label="Teléfono" value={basics.phone} onChange={(v) => setBasic({ phone: v })} placeholder="+34 600 123 456" />
              </FieldRow>
              <FieldRow>
                <TextField label="Ubicación" value={basics.location} onChange={(v) => setBasic({ location: v })} placeholder="Madrid, España" />
                <TextField label="Sitio web" value={basics.website} onChange={(v) => setBasic({ website: v })} placeholder="anagarcia.dev" />
              </FieldRow>
            </CollapsibleSection>

            <CollapsibleSection title="Redes y enlaces" count={basics.profiles.length}>
              <ProfilesEditor items={basics.profiles} onChange={(next) => setBasic({ profiles: next })} />
            </CollapsibleSection>

            <CollapsibleSection title="Resumen profesional">
              <TextArea label="Perfil" value={basics.summary} onChange={(v) => setBasic({ summary: v })} placeholder="Breve descripción de tu perfil, experiencia y objetivos." />
            </CollapsibleSection>

            <CollapsibleSection title="Experiencia" count={c.experience.length}>
              <ExperienceEditor items={c.experience} onChange={(next) => setSection("experience", next)} />
            </CollapsibleSection>

            <CollapsibleSection title="Educación" count={c.education.length}>
              <EducationEditor items={c.education} onChange={(next) => setSection("education", next)} />
            </CollapsibleSection>

            <CollapsibleSection title="Habilidades" count={c.skills.length}>
              <SkillsEditor
                items={c.skills}
                onChange={(next) => setSection("skills", next)}
                layout={resume.theme.skillLayout}
                onLayoutChange={(skillLayout) =>
                  updateTheme(resume.id, (theme) => ({ ...theme, skillLayout }))
                }
              />
            </CollapsibleSection>

            <CollapsibleSection title="Proyectos" count={c.projects.length}>
              <ProjectsEditor items={c.projects} onChange={(next) => setSection("projects", next)} />
            </CollapsibleSection>

            <CollapsibleSection title="Idiomas" count={c.languages.length}>
              <LanguagesEditor items={c.languages} onChange={(next) => setSection("languages", next)} />
            </CollapsibleSection>

            <CollapsibleSection title="Certificaciones" count={c.certifications.length}>
              <CertificationsEditor items={c.certifications} onChange={(next) => setSection("certifications", next)} />
            </CollapsibleSection>

            <CollapsibleSection title="Secciones personalizadas" count={countCustom} defaultOpen={false}>
              <CustomSectionsEditor items={c.customSections} onChange={(next) => setSection("customSections", next)} />
            </CollapsibleSection>
          </div>
        </div>

        <div className="editor-preview">
          <ResumePreview resume={resume} />
        </div>
      </div>
    </>
  );
}
