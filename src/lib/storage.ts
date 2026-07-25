import type { PapyraData, Resume } from "../types/resume";
import { createDefaultTheme } from "./defaults";

const STORAGE_KEY = "papyra:data";
const CURRENT_VERSION = 1;

function emptyData(): PapyraData {
  return { version: CURRENT_VERSION, resumes: [] };
}

// Rellena campos de tema que puedan faltar en CVs guardados con versiones
// anteriores (p. ej. leftSections/rightSections), sin perder los existentes.
function migrateResume(r: Resume): Resume {
  return { ...r, theme: { ...createDefaultTheme(), ...r.theme } };
}

export function loadData(): PapyraData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyData();
    const parsed = JSON.parse(raw) as PapyraData;
    if (!parsed || !Array.isArray(parsed.resumes)) return emptyData();
    return {
      version: parsed.version ?? CURRENT_VERSION,
      resumes: parsed.resumes.map(migrateResume),
    };
  } catch {
    // Datos corruptos: no reventamos la app, arrancamos vacíos.
    return emptyData();
  }
}

export function saveData(data: PapyraData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Cuota llena o modo privado: se ignora silenciosamente por ahora.
  }
}

export function saveResumes(resumes: Resume[]): void {
  saveData({ version: CURRENT_VERSION, resumes });
}
