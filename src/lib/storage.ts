import type { CVForgeData, Resume } from "../types/resume";

const STORAGE_KEY = "cvforge:data";
const CURRENT_VERSION = 1;

function emptyData(): CVForgeData {
  return { version: CURRENT_VERSION, resumes: [] };
}

export function loadData(): CVForgeData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyData();
    const parsed = JSON.parse(raw) as CVForgeData;
    if (!parsed || !Array.isArray(parsed.resumes)) return emptyData();
    return { version: parsed.version ?? CURRENT_VERSION, resumes: parsed.resumes };
  } catch {
    // Datos corruptos: no reventamos la app, arrancamos vacíos.
    return emptyData();
  }
}

export function saveData(data: CVForgeData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Cuota llena o modo privado: se ignora silenciosamente por ahora.
  }
}

export function saveResumes(resumes: Resume[]): void {
  saveData({ version: CURRENT_VERSION, resumes });
}
