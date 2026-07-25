import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import type { Resume } from "../../types/resume";
import { ClassicTemplate, ExecutiveTemplate, ModernTemplate } from "./templates";
import "./preview.css";

// Ancho de la "hoja" en px (proporción A4). Se escala para caber en el panel.
const PAGE_WIDTH = 820;

export default function ResumePreview({ resume }: { resume: Resume }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [scaledHeight, setScaledHeight] = useState(0);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const page = pageRef.current;
    if (!wrap || !page) return;
    const update = () => {
      const w = wrap.clientWidth;
      const s = Math.min(1, w / PAGE_WIDTH);
      setScale(s);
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
    "--r-accent": resume.theme.accentColor,
    "--r-font": resume.theme.fontFamily,
    "--r-line-height": resume.theme.lineHeight,
    "--r-gap": resume.theme.sectionSpacing,
    width: PAGE_WIDTH,
    transform: `scale(${scale})`,
    transformOrigin: "top left",
  } as CSSProperties;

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
      </div>
    </div>
  );
}
