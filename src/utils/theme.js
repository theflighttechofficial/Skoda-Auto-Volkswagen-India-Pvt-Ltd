import { useEffect, useState } from "react";

const KEY = "theme";

export function getTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#09090B" : "#FFFFFF");
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // storage blocked: theme still applies for this visit
  }
  window.dispatchEvent(new Event("themechange"));
}

export function useTheme() {
  const [theme, set] = useState(getTheme);
  useEffect(() => {
    const sync = () => set(getTheme());
    window.addEventListener("themechange", sync);
    return () => window.removeEventListener("themechange", sync);
  }, []);
  return [theme, () => setTheme(theme === "dark" ? "light" : "dark")];
}
