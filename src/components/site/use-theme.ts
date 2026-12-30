import { useEffect, useState } from "react";

/** Dark by default; remembers the visitor's choice and sets html.pf-light for light mode. */
export function useTheme() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pf-theme");
      if (saved === "light") setDark(false);
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("pf-light", !dark);
    try {
      localStorage.setItem("pf-theme", dark ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
  }, [dark]);

  return { dark, toggle: () => setDark((d) => !d) };
}
