import type { CSSProperties } from "react";
import { CapsuleArt, Pills, TabletArt, type Tone } from "./Medicine";

const steps = [
  { title: "Weigh and mix", text: "The drug and its helpers are weighed, mixed and turned into even granules." },
  { title: "Fill the die", text: "Granules flow from the hopper into a steel die." },
  { title: "Press", text: "Two punches meet and squeeze the granules into one firm tablet." },
  { title: "Pack", text: "Each tablet is pushed out, checked and sealed in its blister." },
];
const at = (start: number, length: number, more?: Record<string, string | number>) => ({ "--at": start, "--for": length, ...more }) as CSSProperties;
const hex = (r: number) => `M${-r / 2} ${-r * 0.87}h${r}L${r} 0 ${r / 2} ${r * 0.87}h${-r}L${-r} 0z`;
const grainTone = ["#d2ac58", "#0f3d24", "#8a5422", "#17502f", "#b98f3e"];
// Fixed, evenly scattered positions, so the server and the browser draw the same grains.
const spread = (i: number, a: number) => ((i * a) % 1 + 1) % 1;
const falling = Array.from({ length: 34 }, (_, i) => ({ x: 128 + spread(i, 0.618) * 74, r: 4.5 + spread(i, 0.37) * 3.5, tone: grainTone[i % 5], start: 0.01 + (i / 34) * 0.15, rest: 232 - Math.floor(i / 7) * 11 }));
const filled = Array.from({ length: 48 }, (_, i) => ({ x: 236 + (i % 8) * 12.2 + (Math.floor(i / 8) % 2) * 5, y: 394 - Math.floor(i / 8) * 11.5, r: 6.6, tone: grainTone[(i * 3) % 5], start: 0.28 + (i / 48) * 0.12 }));
const pack: [Tone, Tone?][] = [["gold"], ["green"], ["gold"], ["green"], ["gold"], ["green"], ["gold"], ["green"], ["gold"], ["green"]];

/** Vertical scrolling runs a tablet press from loose powder to a finished blister strip. */
export function TabletPress() {
  return (
    <section className="press" data-pin aria-labelledby="press-title">
      <div className="press-view">
        <Pills items={[
          { x: 3, y: 12, size: 92, turn: -32, a: "gold", b: "green", drift: 0.16, from: "-160px, 0" }, { x: 90, y: 9, size: 84, turn: 24, a: "brown", drift: -0.12, from: "160px, 0" },
          { x: 46, y: 88, size: 78, turn: 14, a: "green", b: "cream", drift: 0.2, from: "0, 160px" }, { x: 93, y: 80, size: 96, turn: -48, a: "brown", b: "gold", drift: 0.12, from: "160px, 0" },
        ]} />
        <div className="wrap press-in">
          <div className="press-copy">
            <h2 id="press-title" data-reveal="left">How a medicine is made</h2>
            <p data-reveal="left">Keep scrolling to run the tablet press. Our students do this for real in the machine room.</p>
            <ol>{steps.map((s, i) => <li key={s.title} data-reveal="left" style={{ "--a": i * 0.24 + (i ? 0.02 : -0.1), "--b": i === 3 ? 2 : (i + 1) * 0.24 + 0.02 } as CSSProperties}><b>{s.title}</b><span>{s.text}</span></li>)}</ol>
          </div>
          <svg className="press-art" viewBox="40 0 700 600" role="img" aria-label="A tablet press filling a die with granules, pressing a tablet and packing ten tablets into a blister strip">
            <defs>
              <linearGradient id="steel" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#8f6c25" /><stop offset=".3" stopColor="#f3dfa6" /><stop offset=".55" stopColor="#d2ac58" /><stop offset="1" stopColor="#7d5c1c" /></linearGradient>
              <linearGradient id="block" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5f3a23" /><stop offset="1" stopColor="#2b180f" /></linearGradient>
              <linearGradient id="frame" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#17502f" /><stop offset="1" stopColor="#082415" /></linearGradient>
              <clipPath id="bore"><rect x="231" y="300" width="98" height="108" /></clipPath>
            </defs>
            {/* frame */}
            <path d="M84 36h392v34H84zM98 70h22v470H98zM440 70h22v470h-22zM70 540h420v32H70z" fill="url(#frame)" />
            <path d="M84 40h392M74 545h412" stroke="#d2ac58" strokeOpacity=".7" strokeWidth="2" />
            {/* lower punch */}
            <g className="scrub s-lower" style={at(0, 1)}><path d="M233 410h94v26h-26v104h-42V436h-26z" fill="url(#steel)" /></g>
            {/* granules in the die */}
            <g clipPath="url(#bore)"><g className="scrub s-squeeze" style={at(0.49, 0.13)}>
              {filled.map((g, i) => <path key={i} className="scrub s-fill" style={at(g.start, 0.05)} transform={`translate(${g.x} ${g.y})`} d={hex(g.r)} fill={g.tone} />)}
            </g></g>
            {/* die block */}
            <path d="M120 326h110v110H120zM330 326h110v110H330z" fill="url(#block)" /><path d="M120 327h110M330 327h110" stroke="#d2ac58" strokeWidth="3" />
            {/* hopper with falling granules */}
            <g className="scrub s-shoe" style={at(0.24, 0.24)}>
              {falling.map((g, i) => <g key={i} transform={`translate(${g.x} ${g.rest})`}><path className="scrub s-fall" style={at(g.start, 0.07)} d={hex(g.r)} fill={g.tone} /></g>)}
              <path d="M118 176h94l-22 116v32h-50v-32z" fill="#d2ac58" fillOpacity=".26" stroke="#8f6c25" strokeWidth="4" strokeLinejoin="round" />
            </g>
            {/* upper punch */}
            <g className="scrub s-upper" style={at(0.49, 0.18)}><g className="scrub s-bob" style={at(0.72, 0.24)}><path d="M258 70h44v96h26v64h-96v-64h26z" fill="url(#steel)" /></g></g>
            <g className="scrub s-force" style={at(0.52, 0.1)} stroke="#8a5422" strokeWidth="5" strokeLinecap="round" fill="none"><path d="M200 250v48m-11-12 11 13 11-13M360 250v48m-11-12 11 13 11-13" /></g>
            {/* blister strip */}
            <g data-strip><rect x="532" y="96" width="196" height="440" rx="20" fill="#e6d9bd" stroke="#8f6c25" strokeWidth="2.5" /><path d="M548 112h164v408H548z" fill="none" stroke="#8f6c25" strokeOpacity=".5" strokeDasharray="5 6" strokeWidth="2" />
              {pack.map((_, i) => <rect key={i} x={556 + (i % 2) * 78} y={126 + Math.floor(i / 2) * 78} width="70" height="62" rx="16" fill="#cfbf9b" stroke="#a48c56" strokeWidth="1.5" />)}</g>
            {/* tablets: out of the die, up and across, into the pockets */}
            {pack.map(([a, b], i) => {
              const x = 591 + (i % 2) * 78, y = 157 + Math.floor(i / 2) * 78;
              return <g key={i} transform={`translate(${x} ${y})`}><g className="scrub s-tablet" style={at(0.68 + i * 0.024, 0.085, { "--dx": `${280 - x}px`, "--dy": `${312 - y}px`, "--mx": `${(330 - x) * 0.55}px`, "--my": `${Math.min(150 - y, -40)}px` })}><g transform="scale(.7)">{b ? <CapsuleArt a={a} b={b} /> : <TabletArt tone={a} />}</g></g></g>;
            })}
            <g className="scrub s-first" style={at(0.56, 0.12)}><g transform="translate(280 385)"><TabletArt tone="gold" /></g></g>
          </svg>
        </div>
      </div>
    </section>
  );
}
