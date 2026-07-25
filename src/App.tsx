import { Link, Outlet, useLocation } from "react-router-dom";
import ThemeToggle from "./components/ThemeToggle";
import { IconFile, IconStar } from "./components/icons";

// Layout raíz: cabecera + contenido enrutado.
// El editor tiene su propia barra superior, así que ahí ocultamos la global.
export default function App() {
  const location = useLocation();
  const inEditor = location.pathname.startsWith("/editor/");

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
              href="https://github.com/brunoviews/papyra"
              target="_blank"
              rel="noreferrer"
              title="Dale una estrella en GitHub"
            >
              <IconStar size={15} /> Estrella
            </a>
            <ThemeToggle />
          </div>
        </header>
      )}
      <Outlet />
    </>
  );
}
