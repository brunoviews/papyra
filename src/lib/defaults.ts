import { nanoid } from "nanoid";
import type { Resume, ResumeContent, ResumeTheme, SectionKey } from "../types/resume";

export const DEFAULT_SECTION_ORDER: SectionKey[] = [
  "summary",
  "experience",
  "education",
  "skills",
  "projects",
  "languages",
  "certifications",
];

export function createEmptyContent(): ResumeContent {
  return {
    basics: {
      fullName: "",
      headline: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      summary: "",
      profiles: [],
    },
    experience: [],
    education: [],
    skills: [],
    projects: [],
    languages: [],
    certifications: [],
    customSections: [],
  };
}

export function createDefaultTheme(): ResumeTheme {
  return {
    template: "classic",
    accentColor: "#2563eb",
    fontFamily: "Inter, system-ui, sans-serif",
    fontScale: 1,
    lineHeight: 1.5,
    sectionSpacing: 1,
    pageMargin: 16,
    sectionOrder: [...DEFAULT_SECTION_ORDER],
    hiddenSections: [],
    leftSections: ["skills", "languages", "certifications"],
    rightSections: ["summary", "experience", "education", "projects"],
    skillLayout: "chips",
  };
}

export function createResume(name = "CV sin título"): Resume {
  const now = Date.now();
  return {
    id: nanoid(),
    name,
    createdAt: now,
    updatedAt: now,
    content: createEmptyContent(),
    theme: createDefaultTheme(),
  };
}

// CV de ejemplo para que la primera experiencia no sea una pantalla vacía.
export function createSampleResume(): Resume {
  const base = createResume("CV de ejemplo");
  base.theme.template = "compact";
  base.content.basics = {
    fullName: "Ana García López",
    headline: "Desarrolladora Full-Stack",
    email: "ana.garcia@email.com",
    phone: "+34 600 123 456",
    location: "Madrid, España",
    website: "anagarcia.dev",
    summary:
      "Desarrolladora Full-Stack con más de 5 años de experiencia creando productos web con React, TypeScript y Node.js. Especializada en rendimiento, accesibilidad y colaboración con diseño y producto.",
    profiles: [
      { id: nanoid(), network: "LinkedIn", url: "linkedin.com/in/anagarcia", label: "" },
      { id: nanoid(), network: "GitHub", url: "github.com/anagarcia", label: "" },
      { id: nanoid(), network: "Portfolio", url: "anagarcia.dev", label: "" },
    ],
  };
  base.content.experience = [
    {
      id: nanoid(),
      company: "Tech Solutions S.L.",
      position: "Desarrolladora Full-Stack Senior",
      location: "Madrid",
      startDate: "2022-03",
      endDate: "",
      current: true,
      summary:
        "Lideré la migración del frontend a React + TypeScript, reduciendo el tiempo de carga un 40%.\nDiseñé la API REST del producto principal, usada por más de 10.000 usuarios.\nIntroduje un pipeline de CI/CD que redujo el despliegue de 30 a 5 minutos.",
    },
    {
      id: nanoid(),
      company: "StartUp Innovadora",
      position: "Desarrolladora Web",
      location: "Remoto",
      startDate: "2019-06",
      endDate: "2022-02",
      current: false,
      summary:
        "Desarrollé el panel de administración con React y Redux.\nImplanté pruebas automatizadas que redujeron los errores en producción un 60%.\nRediseñé con producto el onboarding, mejorando la conversión un 18%.",
    },
  ];
  base.content.education = [
    {
      id: nanoid(),
      institution: "Universidad Politécnica de Madrid",
      degree: "Grado en Ingeniería Informática",
      field: "Ingeniería del Software",
      location: "Madrid",
      startDate: "2015-09",
      endDate: "2019-06",
      current: false,
      summary: "Mención en Ingeniería del Software. Proyecto final con matrícula de honor.",
    },
  ];
  base.content.skills = [
    {
      id: nanoid(),
      name: "Lenguajes y frameworks",
      items: [
        { id: nanoid(), name: "JavaScript / TypeScript", level: "" },
        { id: nanoid(), name: "React", level: "" },
        { id: nanoid(), name: "Node.js", level: "" },
        { id: nanoid(), name: "Next.js", level: "" },
        { id: nanoid(), name: "SQL", level: "" },
      ],
    },
    {
      id: nanoid(),
      name: "Herramientas",
      items: [
        { id: nanoid(), name: "Git", level: "" },
        { id: nanoid(), name: "Docker", level: "" },
        { id: nanoid(), name: "PostgreSQL", level: "" },
        { id: nanoid(), name: "Figma", level: "" },
      ],
    },
    {
      id: nanoid(),
      name: "Metodologías",
      items: [
        { id: nanoid(), name: "Scrum / Agile", level: "" },
        { id: nanoid(), name: "TDD", level: "" },
        { id: nanoid(), name: "CI/CD", level: "" },
      ],
    },
  ];
  base.content.projects = [
    {
      id: nanoid(),
      name: "TaskFlow",
      description:
        "Gestor de tareas colaborativo en tiempo real con React, WebSockets y Node.js. Más de 500 usuarios activos.",
      url: "github.com/anagarcia/taskflow",
      startDate: "2023-01",
      endDate: "2023-06",
    },
  ];
  base.content.languages = [
    { id: nanoid(), name: "Español", fluency: "Nativo" },
    { id: nanoid(), name: "Inglés", fluency: "C1" },
    { id: nanoid(), name: "Francés", fluency: "B1" },
  ];
  base.content.certifications = [
    {
      id: nanoid(),
      name: "AWS Certified Developer – Associate",
      issuer: "Amazon Web Services",
      date: "2023",
      url: "",
    },
  ];
  base.updatedAt = Date.now();
  return base;
}
