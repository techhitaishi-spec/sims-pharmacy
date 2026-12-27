import type { Metadata } from "next";
import { HexIcon, type HexIconName } from "@/components/HexIcon";
import { Button, delay, NextStep, PageHero, Shot } from "@/components/ui";
import { machines } from "@/data/college";

export const metadata: Metadata = { title: "Laboratories", description: "The machine room, pharmacology, analysis and medicinal chemistry laboratories, library and Drug Information Centre at SIMS College of Pharmacy." };

const labs: { title: string; text: string; photo: string; focus?: string; icon: HexIconName }[] = [
  { title: "Pharmacology", text: "Students watch how a tissue responds to a drug, using an organ bath and a recording drum, and note every change.", photo: "labs/organ-bath-questions", focus: "50% 45%", icon: "syringe" },
  { title: "Pharmaceutical analysis", text: "The vacuum rotary evaporator removes and recovers solvents gently, so a compound stays intact for testing.", photo: "labs/evaporator-close", focus: "20% 45%", icon: "flask" },
  { title: "Medicinal chemistry", text: "Turning a model in your hands shows why one small change can make a drug stronger, safer or useless.", photo: "chemistry/model-in-hand", focus: "50% 60%", icon: "molecule" },
  { title: "Library", text: "Bookcases for every pharmacy subject, with tables for quiet reading and for talking a problem through.", photo: "library/reading-hall", focus: "50% 50%", icon: "bottle" },
];

export default function Laboratories() {
  return (
    <>
      <PageHero icon="flask" title="Laboratories" lead="Pharmacy is learned with your hands. These are the rooms where that happens." photo="labs/granulation-steps" focus="50% 32%" />
      <section className="sec"><div className="wrap">
        <div className="head"><h2 data-reveal="left">The machine room</h2><p data-reveal="right">Everything needed to make a tablet or capsule from powder, then prove that it works.</p></div>
        <ul className="chips">{machines.map((m, i) => <li key={m.name} data-reveal={i % 2 ? "right" : "left"} style={delay(i * 50)}><b>{m.name}</b><span>{m.text}</span></li>)}</ul>
        <div className="after" data-reveal="left"><Button href="/#machine-room" tone="line">See them in the room</Button></div>
      </div></section>
      <section className="sec sec-brown"><div className="wrap lab-rows">{labs.map((l, i) => (
        <article key={l.title}>
          <Shot slug={l.photo} sizes="(max-width: 899px) 100vw, 50vw" focus={l.focus} from={i % 2 ? "right" : "left"} />
          <div data-reveal={i % 2 ? "left" : "right"}><HexIcon name={l.icon} size={48} /><h2>{l.title}</h2><p>{l.text}</p></div>
        </article>
      ))}</div></section>
      <section className="sec sec-label"><div className="wrap duo">
        <div data-reveal="left"><h2>Drug Information Centre</h2><p>Run by the Department of Pharmacy Practice, the centre answers questions about drugs and therapies for doctors and other health professionals.</p></div>
        <div data-reveal="right"><h2>Central computer lab</h2><p>Software and electronic resources for coursework, literature searches and data analysis.</p></div>
      </div></section>
      <NextStep title="See the labs yourself" text="Call ahead and we will show you around on a working day." />
    </>
  );
}
