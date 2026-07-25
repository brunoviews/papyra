import type { SectionKey } from "../../types/resume";

// Rango de fechas legible: "2022 — Actualidad", "2019 — 2022", "2022".
export function dateRange(start: string, end: string, current?: boolean): string {
  const from = start.trim();
  const to = current ? "Actualidad" : end.trim();
  if (from && to) return `${from} — ${to}`;
  return from || to || "";
}

// Convierte un texto multilínea en una lista de puntos (ignora líneas vacías).
export function bullets(text: string): string[] {
  return text
    .split("\n")
    .map((l) => l.replace(/^[-•*]\s*/, "").trim())
    .filter(Boolean);
}

export const SECTION_LABELS: Record<SectionKey, string> = {
  summary: "Perfil",
  experience: "Experiencia",
  education: "Educación",
  skills: "Habilidades",
  projects: "Proyectos",
  languages: "Idiomas",
  certifications: "Certificaciones",
};

// Une valores no vacíos con un separador.
export function join(parts: (string | undefined)[], sep = " · "): string {
  return parts.map((p) => (p ?? "").trim()).filter(Boolean).join(sep);
}
