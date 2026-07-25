# Papyra — Plan de fases

Alternativa gratuita y de código abierto a FlowCV. **Sin IA, sin job tracker.**
100% en el navegador: tus datos nunca salen de tu dispositivo.

## Principios

- **Coste cero**: sin backend, sin base de datos, sin cuentas. Datos en `localStorage`.
- **Privacidad total**: nada se sube a ningún servidor.
- **PDF gratis e ilimitado**: generado con el motor de impresión del navegador (CSS paged media). Sin marca de agua.
- **Portable**: export/import en JSON (esquema propio, inspirado en JSON Resume).
- **Stack**: React + Vite + TypeScript + Zustand + React Router. Sin dependencias pesadas.

## Ventajas sobre el plan gratuito de FlowCV

- CVs **ilimitados** (FlowCV free: solo 1).
- Todas las plantillas y toda la personalización, sin paywall.
- Tus datos son tuyos: export JSON estándar, sin lock-in.

---

## Fases

Cada fase está pensada para completarse en una sola sesión de trabajo con el modelo
Opus 4.8 (Alto), sin quedarse a medias.

### ✅ Fase 1 — Fundación y gestión multi-CV
- Scaffold Vite + React + TS.
- Modelo de datos completo (`types/resume.ts`).
- Capa de persistencia en `localStorage` (`lib/storage.ts`).
- Store con Zustand: lista de CVs + CV activo + CRUD.
- Dashboard: crear / duplicar / renombrar / borrar CVs.
- Routing (`/` dashboard, `/editor/:id` editor) y layout base.

### ✅ Fase 2 — Editor de secciones
- Formularios para todas las secciones:
  datos personales, resumen, experiencia, educación, habilidades,
  proyectos, idiomas, certificaciones, secciones personalizadas.
- Añadir / eliminar / reordenar entradas (drag & drop nativo + botones ↑ ↓).
- Secciones plegables. Autoguardado en cada cambio.

### ✅ Fase 3 — Vista previa en vivo + plantillas
- Panel de vista previa que refleja los cambios al instante (editor a dos paneles).
- 4 plantillas: Clásica, Compacta, Moderna (dos columnas clara) y Ejecutiva (sidebar oscuro).
- Selector de plantilla por CV. La hoja se escala para caber; alterna editar/vista en móvil.
- Fechas en formato mes/año (input `type=month`); enlaces de perfil como chips con icono.
- La hoja siempre en claro (lista para imprimir en la Fase 5).
- Reordenado de entradas con **dnd-kit**; modales propios (sin `alert`/`prompt`).

### ✅ Fase 4 — Personalización y Export/Import
- Panel "Diseño del CV": color de acento (presets + selector), tipografía (Sans/Serif/Display),
  densidad (Compacta/Normal/Amplia → espaciado e interlineado).
- Reordenar secciones (drag) y ocultarlas (checkbox).
- Export del CV a JSON e Import desde archivo (con validación tolerante).

### ✅ Fase 5 — Exportar a PDF + deploy
- Botón "PDF" que usa el motor de impresión nativo: `@page { size: A4}`, paginación
  real del navegador, se oculta la interfaz y solo se imprime la hoja.
- `print-color-adjust: exact` para que se impriman los fondos (sidebars, píldoras, chips).
- `break-inside: avoid` en entradas para no cortarlas entre páginas.
- Listo para desplegar en **Vercel** (repo público, `vercel.json` con rewrite SPA).

---

## Estado

- [x] Fase 1
- [x] Fase 2
- [x] Fase 3
- [x] Fase 4
- [x] Fase 5
