import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { HexIcon } from "@/components/HexIcon";
import { delay, PageHero } from "@/components/ui";
import { drives, paths } from "@/data/college";

export const metadata: Metadata = { title: "Careers and Placements", description: "Where a pharmacy degree leads, and the companies that have recruited at SIMS College of Pharmacy, Guntur." };

export default function Careers() {
  return (
    <>
      <PageHero icon="case" title="Careers and placements" lead="A pharmacy degree opens doors in industry, hospitals, research and your own business." photo="students/working-it-out" focus="50% 32%" />
      <section className="sec"><div className="wrap"><h2 data-reveal="left">Where you could work</h2>
        <ul className="ways">{paths.map((p, i) => <li key={p.title} data-reveal={i % 2 ? "right" : "left"} style={delay((i % 4) * 60)}><HexIcon name={p.icon} size={46} /><div><h3>{p.title}</h3><p>{p.text}</p></div></li>)}</ul>
      </div></section>
      <section className="sec sec-brown"><div className="wrap"><div className="head"><h2 data-reveal="left">Campus recruitment</h2><p data-reveal="right">Companies that have held drives for our students.</p></div>
        <ul className="drives">{drives.map((d, i) => <li key={d.name} data-reveal={i % 2 ? "right" : "left"}><h3>{d.name}</h3><p>{d.text}</p></li>)}</ul>
      </div></section>
      <section className="sec sec-label" id="register"><div className="wrap duo">
        <div data-reveal="left"><h2>Register for placement support</h2><p className="soft">Final-year students and graduates can share their details with the placement team. Employers can write to us here too.</p></div>
        <div data-reveal="right"><EnquiryForm kind="career" /></div>
      </div></section>
    </>
  );
}
