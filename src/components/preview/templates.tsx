import type { Resume, ResumeContent, SectionKey } from "../../types/resume";
import { bullets, dateRange, join, SECTION_LABELS } from "./render";

// ¿Tiene contenido esta sección? (para no imprimir títulos vacíos)
function hasContent(key: SectionKey, c: ResumeContent): boolean {
  switch (key) {
    case "summary":
      return c.basics.summary.trim().length > 0;
    case "experience":
      return c.experience.length > 0;
    case "education":
      return c.education.length > 0;
    case "skills":
      return c.skills.some((g) => g.items.length > 0 || g.name);
    case "projects":
      return c.projects.length > 0;
    case "languages":
      return c.languages.length > 0;
    case "certifications":
      return c.certifications.length > 0;
  }
}

function orderedSections(resume: Resume): SectionKey[] {
  const { theme, content } = resume;
  return theme.sectionOrder.filter(
    (k) => !theme.hiddenSections.includes(k) && hasContent(k, content),
  );
}

// ---------- Piezas de contenido reutilizables por sección ----------

function ExperienceBlock({ c }: { c: ResumeContent }) {
  return (
    <>
      {c.experience.map((x) => (
        <div className="r-entry" key={x.id}>
          <div className="r-entry-head">
            <span className="r-entry-title">{join([x.position, x.company], " · ")}</span>
            <span className="r-entry-date">{dateRange(x.startDate, x.endDate, x.current)}</span>
          </div>
          {x.location && <div className="r-entry-sub">{x.location}</div>}
          {bullets(x.summary).length > 0 && (
            <ul className="r-bullets">
              {bullets(x.summary).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </>
  );
}

function EducationBlock({ c }: { c: ResumeContent }) {
  return (
    <>
      {c.education.map((x) => (
        <div className="r-entry" key={x.id}>
          <div className="r-entry-head">
            <span className="r-entry-title">{join([x.degree, x.institution], " · ")}</span>
            <span className="r-entry-date">{dateRange(x.startDate, x.endDate, x.current)}</span>
          </div>
          {join([x.field, x.location]) && <div className="r-entry-sub">{join([x.field, x.location])}</div>}
          {x.summary.trim() && <div className="r-entry-text">{x.summary}</div>}
        </div>
      ))}
    </>
  );
}

function ProjectsBlock({ c }: { c: ResumeContent }) {
  return (
    <>
      {c.projects.map((x) => (
        <div className="r-entry" key={x.id}>
          <div className="r-entry-head">
            <span className="r-entry-title">{x.name}</span>
            <span className="r-entry-date">{dateRange(x.startDate, x.endDate)}</span>
          </div>
          {x.url && <div className="r-entry-sub">{x.url}</div>}
          {x.description.trim() && <div className="r-entry-text">{x.description}</div>}
        </div>
      ))}
    </>
  );
}

function SkillsBlock({ c }: { c: ResumeContent }) {
  return (
    <>
      {c.skills.map((g) => (
        <div className="r-skillgroup" key={g.id}>
          {g.name && <div className="r-skillgroup-name">{g.name}</div>}
          <div className="r-skilllist">
            {g.items.map((s) => (
              <span className="r-chip" key={s.id}>
                {s.name}
                {s.level ? <span className="r-chip-level"> · {s.level}</span> : null}
              </span>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

function LanguagesBlock({ c }: { c: ResumeContent }) {
  return (
    <div className="r-inline-list">
      {c.languages.map((l) => (
        <div className="r-inline-item" key={l.id}>
          <span>{l.name}</span>
          {l.fluency && <span className="r-inline-meta">{l.fluency}</span>}
        </div>
      ))}
    </div>
  );
}

function CertificationsBlock({ c }: { c: ResumeContent }) {
  return (
    <>
      {c.certifications.map((x) => (
        <div className="r-entry tight" key={x.id}>
          <div className="r-entry-head">
            <span className="r-entry-title">{x.name}</span>
            <span className="r-entry-date">{x.date}</span>
          </div>
          {x.issuer && <div className="r-entry-sub">{x.issuer}</div>}
        </div>
      ))}
    </>
  );
}

function SummaryBlock({ c }: { c: ResumeContent }) {
  return <p className="r-summary">{c.basics.summary}</p>;
}

function SectionBody({ k, c }: { k: SectionKey; c: ResumeContent }) {
  switch (k) {
    case "summary":
      return <SummaryBlock c={c} />;
    case "experience":
      return <ExperienceBlock c={c} />;
    case "education":
      return <EducationBlock c={c} />;
    case "skills":
      return <SkillsBlock c={c} />;
    case "projects":
      return <ProjectsBlock c={c} />;
    case "languages":
      return <LanguagesBlock c={c} />;
    case "certifications":
      return <CertificationsBlock c={c} />;
  }
}

function CustomBlocks({ c }: { c: ResumeContent }) {
  return (
    <>
      {c.customSections
        .filter((s) => s.items.length > 0)
        .map((sec) => (
          <section className="r-section" key={sec.id}>
            <h2 className="r-section-title">{sec.name || "Sección"}</h2>
            {sec.items.map((it) => (
              <div className="r-entry" key={it.id}>
                <div className="r-entry-head">
                  <span className="r-entry-title">{it.title}</span>
                  <span className="r-entry-date">{it.date}</span>
                </div>
                {it.subtitle && <div className="r-entry-sub">{it.subtitle}</div>}
                {it.description.trim() && <div className="r-entry-text">{it.description}</div>}
              </div>
            ))}
          </section>
        ))}
    </>
  );
}

function ContactLine({ resume }: { resume: Resume }) {
  const b = resume.content.basics;
  const parts = [b.email, b.phone, b.location, b.website, ...b.profiles.map((p) => p.url)];
  return <div className="r-contact">{join(parts, "  ·  ")}</div>;
}

// ================= Plantilla Clásica =================

export function ClassicTemplate({ resume }: { resume: Resume }) {
  const c = resume.content;
  const sections = orderedSections(resume);
  return (
    <div className="r-classic">
      <header className="r-header">
        <h1 className="r-name">{c.basics.fullName || "Tu nombre"}</h1>
        {c.basics.headline && <div className="r-headline">{c.basics.headline}</div>}
        <ContactLine resume={resume} />
      </header>
      {sections.map((k) => (
        <section className="r-section" key={k}>
          <h2 className="r-section-title">{SECTION_LABELS[k]}</h2>
          <SectionBody k={k} c={c} />
        </section>
      ))}
      <CustomBlocks c={c} />
    </div>
  );
}

// ================= Plantilla Moderna (dos columnas) =================

const SIDEBAR_KEYS: SectionKey[] = ["skills", "languages", "certifications"];

export function ModernTemplate({ resume }: { resume: Resume }) {
  const c = resume.content;
  const sections = orderedSections(resume);
  const main = sections.filter((k) => !SIDEBAR_KEYS.includes(k));
  const side = sections.filter((k) => SIDEBAR_KEYS.includes(k));

  return (
    <div className="r-modern">
      <header className="r-modern-header">
        <h1 className="r-name">{c.basics.fullName || "Tu nombre"}</h1>
        {c.basics.headline && <div className="r-headline">{c.basics.headline}</div>}
      </header>
      <div className="r-modern-grid">
        <aside className="r-modern-side">
          <section className="r-section">
            <h2 className="r-section-title">Contacto</h2>
            <div className="r-contact-stack">
              {[
                resume.content.basics.email,
                resume.content.basics.phone,
                resume.content.basics.location,
                resume.content.basics.website,
                ...resume.content.basics.profiles.map((p) => p.url),
              ]
                .filter(Boolean)
                .map((v, i) => (
                  <div key={i}>{v}</div>
                ))}
            </div>
          </section>
          {side.map((k) => (
            <section className="r-section" key={k}>
              <h2 className="r-section-title">{SECTION_LABELS[k]}</h2>
              <SectionBody k={k} c={c} />
            </section>
          ))}
        </aside>
        <main className="r-modern-main">
          {main.map((k) => (
            <section className="r-section" key={k}>
              <h2 className="r-section-title">{SECTION_LABELS[k]}</h2>
              <SectionBody k={k} c={c} />
            </section>
          ))}
          <CustomBlocks c={c} />
        </main>
      </div>
    </div>
  );
}

export type TemplateId = "classic" | "modern";

export const TEMPLATES: { id: TemplateId; name: string }[] = [
  { id: "classic", name: "Clásica" },
  { id: "modern", name: "Moderna" },
];
