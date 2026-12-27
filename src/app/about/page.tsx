import type { Metadata } from "next";
import { Button, delay, NextStep, PageHero, Shot } from "@/components/ui";
import { approvals } from "@/data/college";

export const metadata: Metadata = { title: "About the College", description: "SIMS College of Pharmacy, Guntur: its purpose, its Principal and leadership, approvals and university affiliation." };

const aims = [
  { title: "Teach around the student", text: "Lessons, practicals and mentoring that build confidence as well as knowledge." },
  { title: "Work ethically", text: "Safe, honest practice in the laboratory, the factory and the pharmacy." },
  { title: "Keep learning", text: "Medicine changes every year. We teach students how to keep up." },
];

export default function About() {
  return (
    <>
      <PageHero icon="shield" title="About the college" lead="A pharmacy college in Guntur where students learn by making, testing and asking." photo="chemistry/looking-at-bonds" focus="50% 45%" />
      <section className="sec"><div className="wrap duo">
        <div data-reveal="left"><h2>Part of the SIMS family</h2>
          <p>SIMS began with a nursing institute started by the late Ln. B. R. Prasad and grew into a group of colleges in nursing, pharmacy, physiotherapy, life sciences and management.</p>
          <p>The College of Pharmacy carries that work into medicines. Our aim is to be recognised as a leading pharmacy college whose graduates improve people&rsquo;s health.</p></div>
        <Shot slug="classes/between-lessons" sizes="(max-width: 899px) 100vw, 50vw" focus="50% 60%" />
      </div></section>
      <section className="sec sec-brown"><div className="wrap"><h2 data-reveal="left">What we work towards</h2>
        <ul className="trio">{aims.map((a, i) => <li key={a.title} data-reveal={["left", "bottom", "right"][i]} style={delay(i * 90)}><h3>{a.title}</h3><p>{a.text}</p></li>)}</ul>
      </div></section>
      <section className="sec"><div className="wrap duo duo-wide">
        <Shot slug="people/principal-office" sizes="(max-width: 899px) 100vw, 58vw" focus="50% 60%" />
        <div data-reveal="right"><h2>Our Principal</h2><p className="role">Dr. B. Thangabalan, M.Pharm., Ph.D.</p><p>As Professor and Principal, Dr. Thangabalan guides teaching, laboratories and student progress across B.Pharm, Pharm.D and M.Pharm.</p><Button href="/contact" tone="line" icon="phone">Contact the college</Button></div>
      </div></section>
      <section className="sec sec-label"><div className="wrap duo duo-narrow">
        <Shot slug="people/secretary" sizes="(max-width: 899px) 80vw, 30vw" from="left" focus="50% 20%" />
        <div data-reveal="right"><h2>Leading the SIMS institutions</h2><p className="role">Dr. B. Siva Sireesha, Secretary and Correspondent</p><p>Dr. Sireesha leads the growth, outreach and shared work of the SIMS colleges in Guntur.</p></div>
      </div></section>
      <section className="sec" id="approvals"><div className="wrap"><h2 data-reveal="left">Approvals and affiliation</h2>
        <ul className="stamps">{approvals.map((a, i) => <li key={a.short} data-reveal="bottom" style={delay(i * 90)}><b>{a.short}</b><h3>{a.name}</h3><p>{a.text}</p></li>)}</ul>
      </div></section>
      <NextStep title="Meet us in person" text="Walk through the labs and the library with someone from the college." />
    </>
  );
}
