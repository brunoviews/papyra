import { create } from "zustand";
import type { Resume, ResumeContent, ResumeTheme } from "../types/resume";
import { createResume } from "../lib/defaults";
import { loadData, saveResumes } from "../lib/storage";
import { nanoid } from "nanoid";

interface ResumeState {
  resumes: Resume[];
  // --- gestión de la colección ---
  addResume: (name?: string) => Resume;
  duplicateResume: (id: string) => Resume | undefined;
  renameResume: (id: string, name: string) => void;
  deleteResume: (id: string) => void;
  getResume: (id: string) => Resume | undefined;
  // --- edición del contenido/tema de un CV (se usa a fondo desde Fase 2) ---
  updateContent: (id: string, updater: (content: ResumeContent) => ResumeContent) => void;
  updateTheme: (id: string, updater: (theme: ResumeTheme) => ResumeTheme) => void;
  importResume: (resume: Resume) => Resume;
}

// Persiste la lista completa tras cualquier cambio.
function persist(resumes: Resume[]): Resume[] {
  saveResumes(resumes);
  return resumes;
}

function touch(resume: Resume): Resume {
  return { ...resume, updatedAt: Date.now() };
}

export const useResumeStore = create<ResumeState>((set, get) => ({
  resumes: loadData().resumes,

  addResume: (name) => {
    const resume = createResume(name);
    set((s) => ({ resumes: persist([resume, ...s.resumes]) }));
    return resume;
  },

  duplicateResume: (id) => {
    const original = get().resumes.find((r) => r.id === id);
    if (!original) return undefined;
    const now = Date.now();
    const copy: Resume = {
      ...structuredClone(original),
      id: nanoid(),
      name: `${original.name} (copia)`,
      createdAt: now,
      updatedAt: now,
    };
    set((s) => ({ resumes: persist([copy, ...s.resumes]) }));
    return copy;
  },

  renameResume: (id, name) => {
    set((s) => ({
      resumes: persist(
        s.resumes.map((r) => (r.id === id ? touch({ ...r, name }) : r)),
      ),
    }));
  },

  deleteResume: (id) => {
    set((s) => ({ resumes: persist(s.resumes.filter((r) => r.id !== id)) }));
  },

  getResume: (id) => get().resumes.find((r) => r.id === id),

  updateContent: (id, updater) => {
    set((s) => ({
      resumes: persist(
        s.resumes.map((r) =>
          r.id === id ? touch({ ...r, content: updater(r.content) }) : r,
        ),
      ),
    }));
  },

  updateTheme: (id, updater) => {
    set((s) => ({
      resumes: persist(
        s.resumes.map((r) =>
          r.id === id ? touch({ ...r, theme: updater(r.theme) }) : r,
        ),
      ),
    }));
  },

  importResume: (resume) => {
    // Reasigna id para no colisionar con uno existente.
    const now = Date.now();
    const imported: Resume = { ...resume, id: nanoid(), createdAt: now, updatedAt: now };
    set((s) => ({ resumes: persist([imported, ...s.resumes]) }));
    return imported;
  },
}));
