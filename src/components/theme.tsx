"use client";
import { useEffect, useState } from "react";
export function ThemeToggle() {
  const [light,setLight] = useState(false);
  useEffect(() => { setLight(document.documentElement.dataset.theme === "light"); }, []);
  function toggle() {
    const next = !light;
    document.documentElement.dataset.theme = next ? "light" : "dark";
    try { localStorage.setItem("yakedev-theme",next ? "light" : "dark"); } catch {}
    setLight(next);
  }
  return <button className="theme-button" type="button" onClick={toggle} aria-label={light ? "Activer le thème sombre" : "Activer le thème clair"} title="Changer le thème"><span aria-hidden="true">{light ? "☾" : "☀"}</span></button>;
}
