export type TemplateId =
  | "classic"
  | "compact"
  | "modern"
  | "executive"
  | "nordic"
  | "legal"
  | "studio";

export const TEMPLATES: { id: TemplateId; name: string; description: string }[] = [
  { id: "classic", name: "Clásica", description: "Equilibrada y atemporal" },
  { id: "compact", name: "Compacta", description: "Una página, máxima síntesis" },
  { id: "modern", name: "Moderna", description: "Dos columnas luminosas" },
  { id: "executive", name: "Ejecutiva", description: "Sidebar de alto contraste" },
  { id: "nordic", name: "Nórdica", description: "Minimalismo técnico" },
  { id: "legal", name: "Legal", description: "Formal y jerárquica" },
  { id: "studio", name: "Studio", description: "Editorial para perfiles creativos" },
];
