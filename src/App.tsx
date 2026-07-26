import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import ThemeToggle from "./components/ThemeToggle";
import { IconFile, IconStar } from "./components/icons";

const REPO = "brunoviews/papyra";

// Nº de estrellas del repo, con caché de 1h en localStorage para no
// agotar el rate limit de la API ni provocar parpadeos.
function useStarCount() {
  const [stars, setStars] = useState<number | null>(null);
  useEffect(() => {
    const KEY = "papyra:stars";
    try {
      const cached = localStorage.getItem(KEY);
      if (cached) {
        const { n, t } = JSON.parse(cached);
        setStars(n);
        if (Date.now() - t < 3_600_000) return;
      }
    } catch {
      /* ignore */
    }
    fetch(`https://api.github.com/repos/${REPO}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && typeof d.stargazers_count === "number") {
          setStars(d.stargazers_count);
          try {
            localStorage.setItem(KEY, JSON.stringify({ n: d.stargazers_count, t: Date.now() }));
          } catch {
            /* ignore */
          }
        }
      })
      .catch(() => {});
  }, []);
  return stars;
}

// Layout raíz: cabecera + contenido enrutado.
// El editor tiene su propia barra superior, así que ahí ocultamos la global.
export default function App() {
  const location = useLocation();
  const inEditor = location.pathname.startsWith("/editor/");
  const stars = useStarCount();

  return (
    <>
      {!inEditor && (
        <header className="app-header">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <IconFile size={19} />
            </span>
            <span className="brand-word">Papyra</span>
            <span className="brand-tag">gratis · privado · open source</span>
          </Link>
          <div className="header-right">
            <a
              className="btn btn-sm star-btn"
              href={`https://github.com/${REPO}`}
              target="_blank"
              rel="noreferrer"
              title="Dale una estrella en GitHub"
            >
              <IconStar size={15} /> <span className="star-label">Estrella</span>
              {stars !== null && <span className="star-count">{stars.toLocaleString("es-ES")}</span>}
            </a>
            <ThemeToggle />
          </div>
        </header>
      )}
      <Outlet />
    </>
  );
}
