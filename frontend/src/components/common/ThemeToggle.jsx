import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";
import { THEME_STORAGE_KEY } from "../../utils/constants";

function getInitialTheme() {
  const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);

  if (storedTheme) {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dim" : "emerald";
}

function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  function handleToggle() {
    setTheme((currentTheme) => (currentTheme === "emerald" ? "dim" : "emerald"));
  }

  return (
    <button
      type="button"
      className="btn btn-circle btn-ghost border border-base-300/70"
      onClick={handleToggle}
      aria-label="Toggle theme"
    >
      {theme === "emerald" ? <FaMoon size={16} /> : <FaSun size={16} />}
    </button>
  );
}

export default ThemeToggle;
