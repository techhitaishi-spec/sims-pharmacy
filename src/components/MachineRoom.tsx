"use client";
import { useState, type CSSProperties, type ReactNode } from "react";
import { machines } from "@/data/college";

/** The real machine room photo with a hexagon marker on each machine. */
export function MachineRoom({ photo }: { photo: ReactNode }) {
  const [now, setNow] = useState(1);
  const m = machines[now];
  return (
    <div className="room">
      <div className="room-photo">
        {photo}
        {machines.map((item, i) => (
          <button key={item.name} type="button" className="room-dot" style={{ left: `${item.x}%`, top: `${item.y}%`, "--i": i } as CSSProperties} aria-pressed={i === now} aria-label={item.name} onClick={() => setNow(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setNow(i)}>
            <svg viewBox="0 0 40 35" aria-hidden="true"><path d="M10 1h20l9 16.500L30 34H10L1 17.500z" /><path className="room-plus" d="M20 11v13M13.5 17.500h13" /></svg>
          </button>
        ))}
      </div>
      <div className="label room-card" aria-live="polite"><div key={m.name}><h3>{m.name}</h3><p>{m.text}</p></div></div>
      <div className="room-list" role="group" aria-label="Machines">{machines.map((item, i) => <button key={item.name} type="button" aria-pressed={i === now} onClick={() => setNow(i)}>{item.name}</button>)}</div>
    </div>
  );
}
