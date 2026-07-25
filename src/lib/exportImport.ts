import type { Resume } from "../types/resume";
import { createDefaultTheme, createEmptyContent } from "./defaults";

function slug(name: string): string {
  return (
    name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "curriculum"
  );
}

// Descarga un CV como archivo JSON.
export function downloadResumeJSON(resume: Resume): void {
  const blob = new Blob([JSON.stringify(resume, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `papyra-${slug(resume.name)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// Interpreta un CV importado, rellenando huecos con los valores por defecto
// para tolerar exportaciones antiguas o parciales. Devuelve null si no es válido.
export function parseResumeJSON(text: string): Resume | null {
  try {
    const p = JSON.parse(text) as Partial<Resume>;
    if (!p || typeof p !== "object" || !p.content || !p.content.basics) return null;
    return {
      id: p.id ?? "",
      name: p.name ?? "CV importado",
      createdAt: p.createdAt ?? Date.now(),
      updatedAt: Date.now(),
      content: { ...createEmptyContent(), ...p.content },
      theme: { ...createDefaultTheme(), ...p.theme },
    };
  } catch {
    return null;
  }
}

// Lee un archivo y devuelve el CV interpretado.
export function readResumeFile(file: File): Promise<Resume | null> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(parseResumeJSON(String(reader.result)));
    reader.onerror = () => resolve(null);
    reader.readAsText(file);
  });
}
