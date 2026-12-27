"use client";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "./Icon";

const HOLD = 6500;

/** Full-screen photographs that fade into each other behind the honeycomb. */
export function HomeHero({ shots, comb, children }: { shots: { name: string; photo: ReactNode }[]; comb: ReactNode; children: ReactNode }) {
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false); }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setNow((n) => (n + 1) % shots.length), HOLD);
    return () => clearTimeout(timer);
  }, [playing, now, shots.length]);
  return (
    <section className="hero" aria-label="Welcome" style={{ "--hold": `${HOLD}ms` } as CSSProperties}>
      <div className="hero-view">{shots.map((s, i) => <div key={s.name} data-now={i === now || undefined} aria-hidden={i !== now}>{s.photo}</div>)}</div>
      <div className="wrap hero-in">
        <div className="hero-copy">{children}</div>
        {comb}
      </div>
      <div className="hero-dose" role="group" aria-label="Photos" data-playing={playing || undefined}>
        {shots.map((s, i) => <button key={s.name} type="button" aria-label={`Show photo: ${s.name}`} aria-pressed={i === now} onClick={() => setNow(i)}><i key={i === now ? `on-${now}` : "off"} /></button>)}
        <button type="button" className="hero-pause" aria-label={playing ? "Pause photos" : "Play photos"} onClick={() => setPlaying((p) => !p)}><Icon name={playing ? "pause" : "play"} size={16} /></button>
      </div>
    </section>
  );
}
