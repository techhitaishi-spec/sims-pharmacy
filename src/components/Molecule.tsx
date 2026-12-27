import type { CSSProperties } from "react";

type Line = [number, number, number, number];
type Text = [number, number, string, ("start" | "middle" | "end")?];
type Drawing = { box: string; bonds: Line[]; labels: Text[] };

/** Skeletal formulas of the models on the college's own bench. Bonds are 40 units long. */
const drawings: Record<string, Drawing> = {
  salicylic: {
    box: "20 0 240 190",
    bonds: [[100, 70, 134.6, 90], [134.6, 90, 134.6, 130], [134.6, 130, 100, 150], [100, 150, 65.4, 130], [65.4, 130, 65.4, 90], [65.4, 90, 100, 70], [100, 78, 127.6, 94], [127.6, 126, 100, 142], [72.4, 126, 72.4, 94],
      [134.6, 90, 169.3, 70], [166.3, 70, 166.3, 41], [172.3, 70, 172.3, 41], [169.3, 70, 192, 83], [134.6, 130, 157, 143]],
    labels: [[169.3, 32, "O"], [195, 95, "OH", "start"], [160, 155, "OH", "start"]],
  },
  dapsone: {
    box: "18 0 364 170",
    bonds: [[96.2, 80, 130.8, 60], [130.8, 60, 165.4, 80], [165.4, 80, 165.4, 120], [165.4, 120, 130.8, 140], [130.8, 140, 96.2, 120], [96.2, 120, 96.2, 80], [103.2, 84, 130.8, 68], [158.4, 84, 158.4, 116], [130.8, 132, 103.2, 116],
      [234.6, 80, 269.2, 60], [269.2, 60, 303.8, 80], [303.8, 80, 303.8, 120], [303.8, 120, 269.2, 140], [269.2, 140, 234.6, 120], [234.6, 120, 234.6, 80], [241.6, 84, 269.2, 68], [296.8, 84, 296.8, 116], [269.2, 132, 241.6, 116],
      [165.4, 80, 189, 66.5], [234.6, 80, 211, 66.5], [191, 50, 181.5, 33], [196, 47.5, 186.5, 30.5], [209, 50, 218.5, 33], [204, 47.5, 213.5, 30.5], [96.2, 120, 75, 132], [303.8, 120, 325, 132]],
    labels: [[200, 67, "S"], [180, 26, "O"], [220, 26, "O"], [72, 145, "H₂N", "end"], [328, 145, "NH₂", "start"]],
  },
  metronidazole: {
    box: "8 0 250 170",
    bonds: [[138, 82, 162.3, 99.5], [162.3, 99.5, 153.5, 127], [139, 137.5, 110, 137.5], [110, 137.5, 97.7, 99.5], [97.7, 99.5, 121, 82.5], [155.5, 101.8, 147.8, 125.5], [114.9, 130.5, 105.4, 101.5],
      [130, 65, 130, 36], [130, 36, 164.6, 16], [164.6, 16, 187, 29], [162.3, 99.5, 190, 90.5], [97.7, 99.5, 71, 91]],
    labels: [[130, 85, "N"], [150, 146, "N"], [190, 42, "OH", "start"], [193, 95, "CH₃", "start"], [68, 95, "O₂N", "end"]],
  },
};

/** A structure that draws itself bond by bond when it comes into view. */
export function Molecule({ name, title }: { name: keyof typeof drawings | string; title: string }) {
  const d = drawings[name];
  return (
    <svg className="mol" viewBox={d.box} role="img" aria-label={`Chemical structure of ${title}`}>
      {d.bonds.map(([a, b, c, e], i) => <path key={i} d={`M${a} ${b}L${c} ${e}`} pathLength={1} style={{ "--i": i } as CSSProperties} />)}
      {d.labels.map(([x, y, t, anchor = "middle"], i) => <text key={i} x={x} y={y} textAnchor={anchor} style={{ "--i": d.bonds.length + i } as CSSProperties}>{t}</text>)}
    </svg>
  );
}
