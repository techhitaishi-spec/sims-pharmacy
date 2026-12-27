import type { CSSProperties } from "react";
import { HexArt, type HexIconName } from "./HexIcon";

/** Flat-topped tiles: column, row (half rows allowed), icon, and the side each tile flies in from. */
const tiles: [number, number, HexIconName, string][] = [
  [0, 0.5, "stethoscope", "-90px, 0"], [0, 1.5, "pills", "-90px, 0"],
  [1, 0, "flask", "0, -90px"], [1, 1, "molecule", "0, -90px"], [1, 2, "kit", "0, 90px"],
  [2, 1.5, "syringe", "0, 90px"], [2, 0.5, "mortar", "0, -90px"],
  [3, 1, "bottle", "90px, 0"], [3, 2, "ambulance", "90px, 0"],
];
const W = 120, H = W * 0.866, GAP = 7;

/** Glass hexagons with medicine icons. A warm light passes from tile to tile. */
export function Honeycomb({ className = "" }: { className?: string }) {
  return (
    <svg className={`comb ${className}`} viewBox={`-4 -4 ${W * 3.25 + GAP * 3 + 8} ${H * 3 + GAP * 2 + 8}`} aria-hidden="true">
      {tiles.map(([c, r, icon, from], i) => (
        <g key={icon} transform={`translate(${c * (W * 0.75 + GAP)} ${r * (H + GAP)})`}>
          <g className="comb-tile" style={{ "--from": from, "--i": i } as CSSProperties}>
            <path className="comb-glass" d={`M${W * 0.25} 0h${W * 0.5}L${W} ${H / 2} ${W * 0.75} ${H}H${W * 0.25}L0 ${H / 2}z`} />
            <path className="comb-light" d={`M${W * 0.25} 0h${W * 0.5}L${W} ${H / 2} ${W * 0.75} ${H}H${W * 0.25}L0 ${H / 2}z`} />
            <g transform={`translate(${W / 2 - 27} ${H / 2 - 27}) scale(.84)`}><HexArt name={icon} /></g>
          </g>
        </g>
      ))}
    </svg>
  );
}
