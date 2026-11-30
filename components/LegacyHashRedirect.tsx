"use client";
import { useEffect } from "react";

export function LegacyHashRedirect() {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const routes: Record<string, string> = { home: "#home", projects: "#projects", workshop: "#workshop", about: "#about", notes: "/notes/" };
    const destination = routes[hash];
    if (!destination) return;
    if (destination.startsWith("/")) { window.location.replace(destination); return; }
    document.querySelector(destination)?.scrollIntoView();
  }, []);
  return null;
}
