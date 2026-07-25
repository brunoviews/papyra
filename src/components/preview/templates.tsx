import type { ReactNode } from "react";
import type { Basics, Profile, Resume, ResumeContent, SectionKey } from "../../types/resume";
import { bullets, dateRange, href, join, profileLabel, SECTION_LABELS } from "./render";
import {
  IconBriefcase,
  IconCertificate,
  IconExternal,
  IconFile,
  IconFolder,
  IconGithub,
  IconLanguage,
  IconLink,
  IconLinkedin,
  IconMail,
  IconMapPin,
  IconPhone,
  IconSchool,
  IconTools,
  IconUser,
  IconWorld,
} from "../icons";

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

const SECTION_ICONS: Record<SectionKey, ReactNode> = {
  summary: <IconUser size={14} />,
  experience: <IconBriefcase size={14} />,
  education: <IconSchool size={14} />,
  skills: <IconTools size={14} />,
  projects: <IconFolder size={14} />,
  languages: <IconLanguage size={14} />,
  certifications: <IconCertificate size={14} />,
};

function brandIcon(network: string): ReactNode {
  const n = network.toLowerCase();
  if (n.includes("linkedin")) return <IconLinkedin size={13} />;
  if (n.includes("github")) return <IconGithub size={13} />;
  return <IconLink size={13} />;
}

// ---------- Piezas de contenido reutilizables ----------

function ProfileChips({ profiles }: { profiles: Profile[] }) {
  if (profiles.length === 0) return null;
  return (
    <div className="r-chips">
      {profiles.map((p) => (
        <a className="r-profile-chip" key={p.id} href={href(p.url)} target="_blank" rel="noreferrer">
          {brandIcon(p.network)}
          {profileLabel(p)}
        </a>
      ))}
    </div>
  );
}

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
            <span className="r-entry-title">
              {x.name}
              {x.url && (
                <a className="r-ext" href={href(x.url)} target="_blank" rel="noreferrer" aria-label="Enlace">
                  <IconExternal size={12} />
                </a>
              )}
            </span>
            <span className="r-entry-date">{dateRange(x.startDate, x.endDate)}</span>
          </div>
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

function CustomBlocks({ c, pill }: { c: ResumeContent; pill?: boolean }) {
  return (
    <>
      {c.customSections
        .filter((s) => s.items.length > 0)
        .map((sec) => (
          <section className="r-section" key={sec.id}>
            <h2 className={pill ? "r-pill-title" : "r-section-title"}>
              {pill && <IconFile size={14} />}
              {sec.name || "Sección"}
            </h2>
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

// ================= Plantilla Clásica / Compacta =================

export function ClassicTemplate({ resume }: { resume: Resume }) {
  const c = resume.content;
  const b = c.basics;
  const sections = orderedSections(resume);
  return (
    <div className="r-classic">
      <header className="r-header">
        <h1 className="r-name">{b.fullName || "Tu nombre"}</h1>
        {b.headline && <div className="r-headline">{b.headline}</div>}
        <div className="r-contact">{join([b.email, b.phone, b.location, b.website], "  ·  ")}</div>
        <ProfileChips profiles={b.profiles} />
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

// ================= Plantilla Moderna (dos columnas, clara) =================

const MODERN_SIDE: SectionKey[] = ["skills", "languages", "certifications"];

export function ModernTemplate({ resume }: { resume: Resume }) {
  const c = resume.content;
  const b = c.basics;
  const sections = orderedSections(resume);
  const main = sections.filter((k) => !MODERN_SIDE.includes(k));
  const side = sections.filter((k) => MODERN_SIDE.includes(k));

  return (
    <div className="r-modern">
      <header className="r-modern-header">
        <h1 className="r-name">{b.fullName || "Tu nombre"}</h1>
        {b.headline && <div className="r-headline">{b.headline}</div>}
      </header>
      <div className="r-modern-grid">
        <aside className="r-modern-side">
          <section className="r-section">
            <h2 className="r-section-title">Contacto</h2>
            <div className="r-contact-stack">
              {[b.email, b.phone, b.location, b.website].filter(Boolean).map((v, i) => (
                <div key={i}>{v}</div>
              ))}
            </div>
            <ProfileChips profiles={b.profiles} />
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

// ================= Plantilla Ejecutiva (sidebar oscuro) =================

const EXEC_SIDE: SectionKey[] = ["languages", "education", "certifications"];

function ContactRows({ b }: { b: Basics }) {
  const rows: { icon: ReactNode; text: string; url?: string }[] = [];
  if (b.email) rows.push({ icon: <IconMail size={13} />, text: b.email, url: `mailto:${b.email}` });
  if (b.phone) rows.push({ icon: <IconPhone size={13} />, text: b.phone });
  if (b.location) rows.push({ icon: <IconMapPin size={13} />, text: b.location });
  if (b.website) rows.push({ icon: <IconWorld size={13} />, text: b.website, url: href(b.website) });
  for (const p of b.profiles) rows.push({ icon: brandIcon(p.network), text: profileLabel(p), url: href(p.url) });

  return (
    <div className="r-exec-contact">
      {rows.map((r, i) =>
        r.url ? (
          <a className="r-exec-contact-row" key={i} href={r.url} target="_blank" rel="noreferrer">
            <span className="r-exec-ci">{r.icon}</span>
            {r.text}
          </a>
        ) : (
          <div className="r-exec-contact-row" key={i}>
            <span className="r-exec-ci">{r.icon}</span>
            {r.text}
          </div>
        ),
      )}
    </div>
  );
}

function PillSection({ k, c }: { k: SectionKey; c: ResumeContent }) {
  return (
    <section className="r-section">
      <h2 className="r-pill-title">
        {SECTION_ICONS[k]}
        {SECTION_LABELS[k]}
      </h2>
      <SectionBody k={k} c={c} />
    </section>
  );
}

export function ExecutiveTemplate({ resume }: { resume: Resume }) {
  const c = resume.content;
  const b = c.basics;
  const sections = orderedSections(resume);
  const main = sections.filter((k) => !EXEC_SIDE.includes(k));
  const side = sections.filter((k) => EXEC_SIDE.includes(k));

  return (
    <div className="r-exec">
      <aside className="r-exec-side">
        <div className="r-exec-namebox">
          <h1 className="r-name">{b.fullName || "Tu nombre"}</h1>
          {b.headline && <div className="r-headline">{b.headline}</div>}
        </div>
        <ContactRows b={b} />
        {side.map((k) => (
          <PillSection k={k} c={c} key={k} />
        ))}
      </aside>
      <main className="r-exec-main">
        {main.map((k) => (
          <PillSection k={k} c={c} key={k} />
        ))}
        <CustomBlocks c={c} pill />
      </main>
    </div>
  );
}

// ================= Registro de plantillas =================

export type TemplateId = "classic" | "compact" | "modern" | "executive";

export const TEMPLATES: { id: TemplateId; name: string }[] = [
  { id: "classic", name: "Clásica" },
  { id: "compact", name: "Compacta" },
  { id: "modern", name: "Moderna" },
  { id: "executive", name: "Ejecutiva" },
];
