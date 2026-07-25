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
      "Desarrolladora Full-Stack con más de 5 años de experiencia construyendo aplicaciones web con React, TypeScript y Node.js. Apasionada por el código limpio, la accesibilidad y el rendimiento. Experiencia liderando equipos pequeños y colaborando con diseño y producto para llevar ideas de la pizarra a producción.",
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
        "Lideré la migración del frontend a React + TypeScript, reduciendo el tiempo de carga un 40%.\nDiseñé y documenté la API REST del producto principal, usada por más de 10.000 usuarios.\nMentoricé a dos desarrolladoras junior mediante revisiones de código y pair programming.\nIntroduje un pipeline de CI/CD que redujo el tiempo de despliegue de 30 a 5 minutos.",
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
        "Desarrollé nuevas funcionalidades del panel de administración con React y Redux.\nImplementé una suite de pruebas automatizadas que redujo los errores en producción un 60%.\nColaboré con diseño para rehacer el flujo de onboarding, mejorando la conversión un 18%.",
    },
    {
      id: nanoid(),
      company: "Agencia Digital Creativa",
      position: "Desarrolladora Frontend Junior",
      location: "Madrid",
      startDate: "2018-01",
      endDate: "2019-05",
      current: false,
      summary:
        "Maqueté sitios web responsive para clientes de distintos sectores con HTML, CSS y JavaScript.\nOptimicé el rendimiento y la accesibilidad, alcanzando puntuaciones Lighthouse superiores a 95.",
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
    {
      id: nanoid(),
      institution: "Ironhack",
      degree: "Bootcamp de Desarrollo Web",
      field: "Full-Stack JavaScript",
      location: "Madrid",
      startDate: "2017-06",
      endDate: "2017-09",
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
    {
      id: nanoid(),
      name: "DevBlog",
      description:
        "Plataforma de blogging con Next.js y Markdown, optimizada para SEO y con puntuación Lighthouse de 100.",
      url: "anagarcia.dev/devblog",
      startDate: "2022-05",
      endDate: "2022-09",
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
    {
      id: nanoid(),
      name: "Professional Scrum Master I",
      issuer: "Scrum.org",
      date: "2021",
      url: "",
    },
  ];
  base.content.customSections = [
    {
      id: nanoid(),
      name: "Voluntariado",
      items: [
        {
          id: nanoid(),
          title: "Mentora",
          subtitle: "Django Girls Madrid",
          date: "2021 – Actualidad",
          description: "Mentora de mujeres que dan sus primeros pasos en programación.",
        },
      ],
    },
  ];
  base.updatedAt = Date.now();
  return base;
}
