import type { ReactNode } from "react";

/** Medicine icons on a 64 by 64 grid. "s" shapes are softly filled, everything else is line work. */
const art = {
  flask: <><path className="s" d="M20.5 40h23l5.2 9.4A4.4 4.4 0 0 1 45 56H19a4.4 4.4 0 0 1-3.7-6.6z" /><path d="M26 8h12M28 8v16.5L15.3 49.4A4.4 4.4 0 0 0 19 56h26a4.4 4.4 0 0 0 3.7-6.6L36 24.5V8M20.5 40h23M28 47h.1M36 51h.1" /></>,
  pills: <><path className="s" d="M12.5 33.5 23 23l12 12-10.5 10.500a8.5 8.5 0 0 1-12-12z" /><path d="M12.5 33.5 30 16a8.5 8.5 0 0 1 12 12L24.5 45.500a8.5 8.5 0 0 1-12-12zM21.5 24.500l12 12" /><path className="s" d="M37 47.500c0-5.5 4-9 9.5-9s9.5 3.5 9.5 9-4 9-9.5 9-9.5-3.5-9.5-9z" /><path d="M37 47.500c0-5.5 4-9 9.5-9s9.5 3.5 9.5 9-4 9-9.5 9-9.5-3.5-9.5-9zM40.5 53.500l12-12" /></>,
  molecule: <><path d="M32 13 47 21.700v17.600L32 48 17 39.300V21.700zM32 48v8M47 21.700l7-4M17 21.700l-7-4M32 18.500l10 5.800M42 36.700l-10 5.800M21.8 24.500v12" /><path className="s" d="M32 13 47 21.700v17.600L32 48 17 39.300V21.700z" /></>,
  stethoscope: <><path d="M17 9h-4v13a11 11 0 0 0 22 0V9h-4M24 33v8a12 12 0 0 0 24 0v-6" /><path className="s" d="M43 30a5 5 0 1 1 10 0 5 5 0 0 1-10 0z" /><path d="M43 30a5 5 0 1 1 10 0 5 5 0 0 1-10 0z" /></>,
  kit: <><path className="s" d="M9 21h46v32H9z" /><path d="M9 21h46v32H9zM23 21v-8h18v8M32 29v16M24 37h16" /></>,
  syringe: <><path className="s" d="m20 38 16-16 9 9-16 16h-9z" /><path d="m41 9 14 14M48 16l-8 8M31 17l16 16M36 22 20 38v9h9l16-16M20 47 9 58M27 31l4 4M32.5 25.500l4 4" /></>,
  mortar: <><path className="s" d="M12 30h40c0 11-5 18-12 21H24c-7-3-12-10-12-21z" /><path d="M9 30h46M12 30c0 11 5 18 12 21h16c7-3 12-10 12-21M21 56h22M33 30 46 9l5 3.200L40.5 30" /></>,
  bottle: <><path className="s" d="M18 32h28v14H18z" /><path d="M22 8h20v9H22zM25 17v4c-4 1.5-7 4-7 8v23a4 4 0 0 0 4 4h20a4 4 0 0 0 4-4V29c0-4-3-6.5-7-8v-4M18 32h28M18 46h28M32 35.500v7M28.5 39h7" /></>,
  ambulance: <><path className="s" d="M6 17h31v29H6z" /><path d="M37 46H25M12 46H6V17h31v29M37 25h11l10 11v10h-5M47 46H37M21.5 24v12M15.5 30h12M44 30v6h9M12 46.500a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0zM40 46.500a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0z" /></>,
  leaf: <><path className="s" d="M12 50C8 26 24 12 54 10c0 28-14 44-36 40z" /><path d="M10 56C16 40 26 30 42 22M12 48C9 26 24 12 54 10c0 28-14 43-35 39M24 35v-9M31 29.5 41 32" /></>,
  shield: <><path className="s" d="M32 8 52 15v15c0 13-8 21-20 26C20 51 12 43 12 30V15z" /><path d="M32 8 52 15v15c0 13-8 21-20 26C20 51 12 43 12 30V15zM32 21v20M22 31h20" /></>,
  form: <><path className="s" d="M14 9h26l10 10v37H14z" /><path d="M14 9h26l10 10v37H14zM40 9v10h10M22 28h20M22 37h20M22 46h11" /></>,
  case: <><path className="s" d="M8 20h48v14H8z" /><path d="M8 20h48v33H8zM23 20v-8h18v8M8 34h48M28 31h8v7h-8z" /></>,
  photo: <><path className="s" d="m10 48 14-16 10 10 8-8 12 14z" /><path d="M10 13h44v36H10zM10 46l14-14 10 10 8-8 12 12M41 24h.1" /></>,
  pin: <><path className="s" d="M32 57S50 41 50 27a18 18 0 0 0-36 0c0 14 18 30 18 30z" /><path d="M32 57S50 41 50 27a18 18 0 0 0-36 0c0 14 18 30 18 30zM32 19v16M24 27h16" /></>,
} satisfies Record<string, ReactNode>;

export type HexIconName = keyof typeof art;

/** The drawing alone, to place inside another svg. */
export const HexArt = ({ name }: { name: HexIconName }) => <g className="hex-art">{art[name]}</g>;

export function HexIcon({ name, size = 44 }: { name: HexIconName; size?: number }) {
  return <svg className="hex-icon" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true"><HexArt name={name} /></svg>;
}
