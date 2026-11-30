import Image from "next/image";
import type { CSSProperties } from "react";
export function ThemeImage({ darkSrc, lightSrc, alt, width, height, className }: { darkSrc: string; lightSrc: string; alt: string; width: number; height: number; className?: string }) {
  return <Image src={darkSrc} style={{ "--light-logo": `url('${lightSrc}')` } as CSSProperties} alt={alt} width={width} height={height} className={`theme-image ${className || ""}`} unoptimized />;
}
