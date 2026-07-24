import { Link, Outlet, useLocation } from "react-router-dom";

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
            <span className="brand-mark">◆</span>
            CVForge
            <span className="brand-tag">gratis · privado · open source</span>
          </Link>
        </header>
      )}
      <Outlet />
    </>
  );
}
