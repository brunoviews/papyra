import type { Profile, SectionKey } from "../../types/resume";

// Formatea una fecha "YYYY-MM" (input type=month) como "MM/YYYY".
// Cualquier otro texto (p. ej. "2022") se devuelve tal cual, para compatibilidad.
export function formatMonth(value: string): string {
  const v = value.trim();
  const m = /^(\d{4})-(\d{2})$/.exec(v);
  if (m) return `${m[2]}/${m[1]}`;
  return v;
}

// Rango de fechas legible: "05/2022 – Actualidad", "09/2019 – 06/2022", "2022".
export function dateRange(start: string, end: string, current?: boolean): string {
  const from = formatMonth(start);
  const to = current ? "Actualidad" : formatMonth(end);
  if (from && to) return `${from} – ${to}`;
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

// Etiqueta visible de un perfil (para el chip): el nombre de la red, o un
// dominio abreviado de la URL como último recurso. Nunca la URL entera.
export function profileLabel(p: Profile): string {
  if (p.label.trim()) return p.label.trim();
  if (p.network.trim()) return p.network.trim();
  const url = p.url.trim().replace(/^https?:\/\//, "").replace(/^www\./, "");
  const host = url.split("/")[0];
  return host || url || "Enlace";
}

// Normaliza una URL para el atributo href.
export function href(url: string): string {
  const u = url.trim();
  if (!u) return "#";
  return /^https?:\/\//.test(u) ? u : `https://${u}`;
}
