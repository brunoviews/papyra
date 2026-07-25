export interface ResumePalette {
  name: string;
  accent: string;
  accentInk: string;
  accentSoft: string;
  accentBorder: string;
  sidebar: string;
  sidebarText: string;
  sidebarMuted: string;
  sidebarAccent: string;
}

export const RESUME_PALETTES: ResumePalette[] = [
  {
    name: "Bosque",
    accent: "#0f766e",
    accentInk: "#0b5b54",
    accentSoft: "#edf7f5",
    accentBorder: "#b9ddd8",
    sidebar: "#173b3b",
    sidebarText: "#f4fbfa",
    sidebarMuted: "#bed8d4",
    sidebarAccent: "#7dd3c7",
  },
  {
    name: "Atlántico",
    accent: "#2563eb",
    accentInk: "#1d4ed8",
    accentSoft: "#eff6ff",
    accentBorder: "#bfdbfe",
    sidebar: "#172554",
    sidebarText: "#f5f8ff",
    sidebarMuted: "#c7d2fe",
    sidebarAccent: "#93c5fd",
  },
  {
    name: "Índigo",
    accent: "#4f46e5",
    accentInk: "#4338ca",
    accentSoft: "#eef2ff",
    accentBorder: "#c7d2fe",
    sidebar: "#25245c",
    sidebarText: "#f7f7ff",
    sidebarMuted: "#c7d2fe",
    sidebarAccent: "#a5b4fc",
  },
  {
    name: "Ciruela",
    accent: "#7c3aed",
    accentInk: "#6d28d9",
    accentSoft: "#f5f3ff",
    accentBorder: "#ddd6fe",
    sidebar: "#3b1f59",
    sidebarText: "#fcfaff",
    sidebarMuted: "#ddd6fe",
    sidebarAccent: "#c4b5fd",
  },
  {
    name: "Frambuesa",
    accent: "#db2777",
    accentInk: "#be185d",
    accentSoft: "#fdf2f8",
    accentBorder: "#fbcfe8",
    sidebar: "#500724",
    sidebarText: "#fff7fb",
    sidebarMuted: "#fbcfe8",
    sidebarAccent: "#f9a8d4",
  },
  {
    name: "Carmín",
    accent: "#e11d48",
    accentInk: "#be123c",
    accentSoft: "#fff1f2",
    accentBorder: "#fecdd3",
    sidebar: "#4c0519",
    sidebarText: "#fff7f8",
    sidebarMuted: "#fecdd3",
    sidebarAccent: "#fda4af",
  },
  {
    name: "Ámbar",
    accent: "#b45309",
    accentInk: "#92400e",
    accentSoft: "#fffbeb",
    accentBorder: "#fde68a",
    sidebar: "#422006",
    sidebarText: "#fffaf0",
    sidebarMuted: "#fde68a",
    sidebarAccent: "#fcd34d",
  },
  {
    name: "Grafito",
    accent: "#334155",
    accentInk: "#1e293b",
    accentSoft: "#f1f5f9",
    accentBorder: "#cbd5e1",
    sidebar: "#0f172a",
    sidebarText: "#f8fafc",
    sidebarMuted: "#cbd5e1",
    sidebarAccent: "#e2e8f0",
  },
  {
    name: "Petróleo",
    accent: "#0e7490",
    accentInk: "#155e75",
    accentSoft: "#ecfeff",
    accentBorder: "#a5f3fc",
    sidebar: "#164e63",
    sidebarText: "#f2fdff",
    sidebarMuted: "#bae6fd",
    sidebarAccent: "#67e8f9",
  },
  {
    name: "Oliva",
    accent: "#4d7c0f",
    accentInk: "#3f6212",
    accentSoft: "#f7fee7",
    accentBorder: "#d9f99d",
    sidebar: "#26370b",
    sidebarText: "#fbfff3",
    sidebarMuted: "#d9f99d",
    sidebarAccent: "#bef264",
  },
  {
    name: "Borgoña",
    accent: "#9f1239",
    accentInk: "#881337",
    accentSoft: "#fff1f2",
    accentBorder: "#fecdd3",
    sidebar: "#3f0a1d",
    sidebarText: "#fff7f9",
    sidebarMuted: "#fecdd3",
    sidebarAccent: "#fda4af",
  },
  {
    name: "Taupe",
    accent: "#6b6259",
    accentInk: "#514a43",
    accentSoft: "#f7f5f3",
    accentBorder: "#ddd7d1",
    sidebar: "#302c28",
    sidebarText: "#fbfaf9",
    sidebarMuted: "#d6d0ca",
    sidebarAccent: "#e7dfd7",
  },
  {
    name: "Acero",
    accent: "#42647d",
    accentInk: "#304c60",
    accentSoft: "#f0f6f8",
    accentBorder: "#c6d8df",
    sidebar: "#1e3442",
    sidebarText: "#f7fbfc",
    sidebarMuted: "#c6d8df",
    sidebarAccent: "#9fc3d2",
  },
];

export function getResumePalette(accentColor: string): ResumePalette {
  return (
    RESUME_PALETTES.find((palette) => palette.accent.toLowerCase() === accentColor.toLowerCase()) ??
    RESUME_PALETTES[0]
  );
}
