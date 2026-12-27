"use client";
import { useState, type CSSProperties } from "react";
import type { Stage } from "@/data/courses";

/** Years laid out like pockets in a blister strip. Choosing one pops it open. */
export function StagePicker({ stages }: { stages: Stage[] }) {
  const [now, setNow] = useState(0);
  const stage = stages[now];
  return (
    <div className="stages">
      <div className="stage-strip" role="tablist" aria-label="Choose a stage">
        {stages.map((s, i) => (
          <button key={s.name} type="button" role="tab" id={`stage-tab-${i}`} aria-selected={i === now} aria-controls="stage-panel" tabIndex={i === now ? 0 : -1} onClick={() => setNow(i)}
            onKeyDown={(e) => {
              const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (!step) return;
              e.preventDefault();
              const next = (i + step + stages.length) % stages.length;
              setNow(next); document.getElementById(`stage-tab-${next}`)?.focus();
            }}><span>{s.name}</span></button>
        ))}
      </div>
      <div className="label stage-panel" role="tabpanel" id="stage-panel" aria-labelledby={`stage-tab-${now}`} key={stage.name}>
        <h3>{stage.title}</h3>
        <ul>{stage.subjects.map((s, i) => <li key={s} style={{ "--i": i } as CSSProperties}>{s}</li>)}</ul>
      </div>
    </div>
  );
}
