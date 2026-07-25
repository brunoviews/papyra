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
  base.content.basics = {
    fullName: "Ana García López",
    headline: "Desarrolladora Full-Stack",
    email: "ana.garcia@email.com",
    phone: "+34 600 123 456",
    location: "Madrid, España",
    website: "anagarcia.dev",
    summary:
      "Desarrolladora con 5 años de experiencia construyendo aplicaciones web con React y Node.js. Apasionada por el código limpio, la accesibilidad y el rendimiento.",
    profiles: [
      { id: nanoid(), network: "LinkedIn", url: "linkedin.com/in/anagarcia", label: "" },
      { id: nanoid(), network: "GitHub", url: "github.com/anagarcia", label: "" },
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
        "Lideré la migración del frontend a React + TypeScript, reduciendo el tiempo de carga un 40%.\nDiseñé la API REST del producto principal usada por más de 10.000 usuarios.",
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
        "Desarrollé nuevas funcionalidades del panel de administración.\nImplementé pruebas automatizadas que redujeron los errores en producción.",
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
      summary: "",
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
        { id: nanoid(), name: "SQL", level: "" },
      ],
    },
  ];
  base.content.languages = [
    { id: nanoid(), name: "Español", fluency: "Nativo" },
    { id: nanoid(), name: "Inglés", fluency: "C1" },
  ];
  base.updatedAt = Date.now();
  return base;
}
