import type { CSSProperties } from "react";

export type Tone = "gold" | "green" | "brown" | "cream";
const shade: Record<Tone, [string, string, string]> = {
  gold: ["#f7e6b4", "#d2ac58", "#8f6c25"], green: ["#5fa27c", "#1d6540", "#0a2f1b"], brown: ["#a8744c", "#6a3f24", "#2f190d"], cream: ["#ffffff", "#f1e8d5", "#b9a988"],
};

/** Shared colours for every pill on the page. Rendered once in the layout. */
export function MedicineDefs() {
  return (
    <svg className="defs" width="0" height="0" aria-hidden="true"><defs>
      {(Object.keys(shade) as Tone[]).map((t) => (
        <linearGradient key={t} id={`pill-${t}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={shade[t][0]} /><stop offset=".42" stopColor={shade[t][1]} /><stop offset="1" stopColor={shade[t][2]} /></linearGradient>
      ))}
    </defs></svg>
  );
}

/** Capsule centred on 0,0: 100 wide, 38 high. */
export const CapsuleArt = ({ a, b }: { a: Tone; b: Tone }) => (
  <g>
    <path d="M0-17h32a17 17 0 0 1 0 34H0z" fill={`url(#pill-${b})`} />
    <path d="M6-19h-37a19 19 0 0 0 0 38H6z" fill={`url(#pill-${a})`} />
    <path d="M-36-11h34M10-10h20" stroke="#fff" strokeOpacity=".62" strokeWidth="3.6" strokeLinecap="round" />
    <path d="M6-19v38" stroke="#000" strokeOpacity=".22" strokeWidth="1.4" />
  </g>
);
/** Oblong tablet with a score line, centred on 0,0: 84 wide, 34 high. */
export const TabletArt = ({ tone }: { tone: Tone }) => (
  <g>
    <rect x="-42" y="-14" width="84" height="34" rx="17" fill={shade[tone][2]} />
    <rect x="-42" y="-17" width="84" height="33" rx="16.5" fill={`url(#pill-${tone})`} />
    <path d="M0-15v29" stroke="#000" strokeOpacity=".26" strokeWidth="2.4" /><path d="M2.2-15v29" stroke="#fff" strokeOpacity=".4" strokeWidth="1.4" />
    <path d="M-28-9.500h20M10-9.500h16" stroke="#fff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" />
  </g>
);

type Pill = { x: number; y: number; size: number; turn: number; a: Tone; b?: Tone; drift: number; from: string };

/** Loose medicines that drift as the page scrolls. Purely decorative. */
export function Pills({ items }: { items: Pill[] }) {
  return (
    <div className="pills" aria-hidden="true">
      {items.map((p, i) => (
        <div key={i} className="pill" data-parallax={p.drift} style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, "--turn": `${p.turn}deg`, "--from": p.from, "--i": i } as CSSProperties}>
          <svg viewBox="-56 -56 112 112"><g className="pill-turn">{p.b ? <CapsuleArt a={p.a} b={p.b} /> : <TabletArt tone={p.a} />}</g></svg>
        </div>
      ))}
    </div>
  );
}

const belt: [Tone, Tone?][] = [["gold", "green"], ["cream"], ["green", "cream"], ["gold"], ["brown", "gold"], ["cream", "green"], ["green"], ["gold", "brown"], ["brown"], ["cream", "gold"]];

/** A slow belt of capsules and tablets along the top of the footer. */
export function PillBelt() {
  const row = belt.map(([a, b], i) => <g key={i} transform={`translate(${70 + i * 144} 34)`}>{b ? <CapsuleArt a={a} b={b} /> : <TabletArt tone={a} />}</g>);
  return (
    <div className="belt" aria-hidden="true"><div className="belt-run">
      {[0, 1].map((n) => <svg key={n} viewBox="0 0 1440 68" preserveAspectRatio="xMinYMid meet">{row}</svg>)}
    </div></div>
  );
}

/** A blister strip down the edge of the screen. One pocket fills for each part of the page you have read. */
export function BlisterScroll() {
  return <div className="blister" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</div>;
}
