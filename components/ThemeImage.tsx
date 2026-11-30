"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
export function ThemeImage({ darkSrc, lightSrc, alt, width, height, className }: { darkSrc: string; lightSrc: string; alt: string; width: number; height: number; className?: string }) {
  const [theme, setTheme] = useState("dark");
  useEffect(() => { const sync = () => setTheme(document.documentElement.dataset.theme || "dark"); sync(); window.addEventListener("byterings-theme-change", sync); return () => window.removeEventListener("byterings-theme-change", sync); }, []);
  return <Image src={theme === "light" ? lightSrc : darkSrc} alt={alt} width={width} height={height} className={className} unoptimized />;
}
