// Modelo de datos de un CV. Inspirado en JSON Resume pero propio y ampliado.
// Todo vive en el navegador; estas estructuras se serializan a JSON en localStorage.

export interface Basics {
  fullName: string;
  headline: string; // p.ej. "Desarrollador Full-Stack"
  email: string;
  phone: string;
  location: string; // p.ej. "Madrid, España"
  website: string;
  summary: string; // resumen / perfil profesional
  profiles: Profile[]; // enlaces sociales (LinkedIn, GitHub...)
}

export interface Profile {
  id: string;
  network: string; // "LinkedIn", "GitHub"...
  url: string;
  label: string; // texto visible opcional
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string; // texto libre: "2021" o "Ene 2021"
  endDate: string; // texto libre; vacío = "Actualidad"
  current: boolean;
  summary: string; // descripción / logros (admite saltos de línea)
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string; // titulación
  field: string; // área de estudio
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  summary: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: string; // opcional: "Avanzado", "B2"...
}

export interface SkillGroup {
  id: string;
  name: string; // p.ej. "Lenguajes", "Idiomas"
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  url: string;
  startDate: string;
  endDate: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  fluency: string; // "Nativo", "C1"...
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url: string;
}

// Sección totalmente libre definida por la persona usuaria.
export interface CustomSectionItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
}

export interface CustomSection {
  id: string;
  name: string; // título de la sección
  items: CustomSectionItem[];
}

// Identificadores estables de las secciones "fijas" para orden/visibilidad.
export type SectionKey =
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "languages"
  | "certifications";

export type SkillLayout = "chips" | "dots-vertical" | "dots-horizontal" | "separator";

export interface ResumeContent {
  basics: Basics;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  projects: ProjectItem[];
  languages: LanguageItem[];
  certifications: CertificationItem[];
  customSections: CustomSection[];
}

// Ajustes de presentación (se usan a fondo en Fase 3/4).
export interface ResumeTheme {
  template: string; // id de plantilla; "classic" por defecto
  accentColor: string;
  fontFamily: string;
  fontScale: number; // multiplicador de tamaño base
  lineHeight: number;
  sectionSpacing: number;
  pageMargin: number; // en mm
  // Orden y visibilidad de las secciones fijas (plantillas de una columna).
  sectionOrder: SectionKey[];
  hiddenSections: SectionKey[];
  // Reparto de secciones en columnas (plantillas a dos columnas).
  leftSections: SectionKey[];
  rightSections: SectionKey[];
  // Presentación de las habilidades en la vista previa.
  skillLayout: SkillLayout;
}

export interface Resume {
  id: string;
  name: string; // nombre del CV para gestionarlo (no aparece impreso)
  createdAt: number;
  updatedAt: number;
  content: ResumeContent;
  theme: ResumeTheme;
}

// Documento raíz que se guarda en localStorage.
export interface PapyraData {
  version: number;
  resumes: Resume[];
}
