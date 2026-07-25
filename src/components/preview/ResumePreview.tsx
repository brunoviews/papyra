import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { getResumePalette } from "../../lib/resumePalettes";
import type { Resume } from "../../types/resume";
import { ClassicTemplate, ExecutiveTemplate, ModernTemplate } from "./templates";
import "./preview.css";

// Dimensiones de una hoja A4 en px a 96dpi (210 × 297 mm). La preview usa
// exactamente el ancho de impresión para que los saltos de página coincidan.
const A4_WIDTH = 794;
const A4_HEIGHT = 1122;

export default function ResumePreview({ resume }: { resume: Resume }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [scaledHeight, setScaledHeight] = useState(0);
  const [pageHeight, setPageHeight] = useState(0);
  const palette = getResumePalette(resume.theme.accentColor);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const page = pageRef.current;
    if (!wrap || !page) return;
    const update = () => {
      const w = wrap.clientWidth;
      const s = Math.min(1, w / A4_WIDTH);
      setScale(s);
      setPageHeight(page.offsetHeight);
      setScaledHeight(page.offsetHeight * s);
    };
    const ro = new ResizeObserver(update);
    ro.observe(wrap);
    ro.observe(page);
    update();
    return () => ro.disconnect();
    // Solo al montar: el observer ya reacciona a cambios de tamaño/contenido.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pageStyle = {
    "--r-accent": palette.accent,
    "--r-accent-ink": palette.accentInk,
    "--r-accent-soft": palette.accentSoft,
    "--r-accent-border": palette.accentBorder,
    "--r-sidebar": palette.sidebar,
    "--r-sidebar-text": palette.sidebarText,
    "--r-sidebar-muted": palette.sidebarMuted,
    "--r-sidebar-accent": palette.sidebarAccent,
    "--r-font": resume.theme.fontFamily,
    "--r-line-height": resume.theme.lineHeight,
    "--r-gap": resume.theme.sectionSpacing,
    width: A4_WIDTH,
    transform: `scale(${scale})`,
    transformOrigin: "top left",
  } as CSSProperties;

  // Posiciones (en px de la hoja) donde empieza cada página A4 nueva.
  const breaks: number[] = [];
  for (let y = A4_HEIGHT; y < pageHeight - 4; y += A4_HEIGHT) breaks.push(y);

  return (
    <div className="resume-scale-wrap" ref={wrapRef} style={{ height: scaledHeight || undefined }}>
      <div className="resume-page" ref={pageRef} style={pageStyle} data-template={resume.theme.template}>
        {resume.theme.template === "modern" ? (
          <ModernTemplate resume={resume} />
        ) : resume.theme.template === "executive" ? (
          <ExecutiveTemplate resume={resume} />
        ) : (
          <ClassicTemplate resume={resume} />
        )}
        {breaks.map((top, i) => (
          <div className="page-break-line" style={{ top }} key={top}>
            <span>Página {i + 2}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
