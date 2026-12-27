"use client";
import { useState } from "react";
import { Button } from "./ui";

const answers = [
  { id: "pcb", label: "10+2 with Biology", can: [["B.Pharm", "/programs/b-pharm"], ["Pharm.D", "/programs/pharm-d"]], how: "Write AP EAPCET and choose college code SIMS during counselling." },
  { id: "pcm", label: "10+2 with Mathematics", can: [["B.Pharm", "/programs/b-pharm"], ["Pharm.D", "/programs/pharm-d"]], how: "Write AP EAPCET and choose college code SIMS during counselling." },
  { id: "dpharm", label: "D.Pharm", can: [["Pharm.D", "/programs/pharm-d"]], how: "A D.Pharm qualifies you for Pharm.D. Ask us about joining B.Pharm in the second year." },
  { id: "bpharm", label: "B.Pharm", can: [["M.Pharm", "/programs/m-pharm"]], how: "Qualify in GPAT or AP PGECET, then pick one of three specialisations." },
];

/** Pick what you have studied, see which courses are open to you. */
export function CourseFinder() {
  const [id, setId] = useState("pcb");
  const a = answers.find((x) => x.id === id)!;
  return (
    <div className="finder">
      <div className="tabs" role="group" aria-label="What have you studied?">{answers.map((x) => <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.label}</button>)}</div>
      <div className="label finder-card" aria-live="polite"><div key={id}><h3>You can apply for {a.can.map(([n]) => n).join(" or ")}</h3><p>{a.how}</p><div className="row">{a.can.map(([n, h]) => <Button key={h} href={h} tone="dark">{n}</Button>)}</div></div></div>
    </div>
  );
}
