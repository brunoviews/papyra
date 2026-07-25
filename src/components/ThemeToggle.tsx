import { useTheme } from "../lib/theme";
import { IconMoon, IconSun } from "./icons";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={isDark ? "Modo claro" : "Modo oscuro"}
      type="button"
    >
      <span className="theme-toggle-track">
        <span className="theme-toggle-icon sun">
          <IconSun size={14} />
        </span>
        <span className="theme-toggle-icon moon">
          <IconMoon size={14} />
        </span>
        <span className="theme-toggle-knob" />
      </span>
    </button>
  );
}
