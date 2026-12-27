import Link from "next/link";
import type { CSSProperties } from "react";
import { HexIcon } from "@/components/HexIcon";
import { Honeycomb } from "@/components/Honeycomb";
import { HomeHero } from "@/components/HomeHero";
import { Icon } from "@/components/Icon";
import { MachineRoom } from "@/components/MachineRoom";
import { Pills } from "@/components/Medicine";
import { Molecule } from "@/components/Molecule";
import { Photo } from "@/components/Photo";
import { TabletPress } from "@/components/TabletPress";
import { Button, delay, Shot } from "@/components/ui";
import { paths } from "@/data/college";
import { courseNav } from "@/data/site";

const shots = [
  { name: "Pharmacology lab", slug: "labs/organ-bath-lesson", focus: "50% 30%" },
  { name: "Tablet compression", slug: "labs/tablet-press-lesson", focus: "50% 35%" },
  { name: "Molecular models", slug: "chemistry/models-class", focus: "50% 45%" },
  { name: "Practical records", slug: "students/five-at-the-bench", focus: "50% 40%" },
];
const coursePhotos = [
  { slug: "students/checking-the-record", focus: "58% 40%" }, { slug: "library/discussion", focus: "78% 40%" }, { slug: "labs/rotary-evaporator", focus: "46% 40%" },
];
const molecules = [
  { id: "salicylic", name: "Salicylic acid", use: "Treats skin conditions, and is the starting point for aspirin." },
  { id: "dapsone", name: "Dapsone", use: "An antibiotic used to treat leprosy." },
  { id: "metronidazole", name: "Metronidazole", use: "Treats infections caused by bacteria and parasites." },
];

export default function Home() {
  return (
    <>
      <HomeHero comb={<Honeycomb />} shots={shots.map((s, i) => ({ name: s.name, photo: <Photo slug={s.slug} sizes="100vw" priority={i === 0} focus={s.focus} /> }))}>
        <h1><span className="line"><span>From molecule</span></span><span className="line"><span><em>to medicine</em></span></span></h1>
        <p>B.Pharm, Pharm.D and M.Pharm in Guntur, taught at the bench and in our own machine room.</p>
        <div className="row"><Button href="/programs/b-pharm">See the courses</Button><Button href="/laboratories" tone="line">Inside the labs</Button></div>
      </HomeHero>

      <section className="intro">
        <Pills items={[{ x: 90, y: 6, size: 104, turn: 32, a: "gold", b: "brown", drift: -0.14, from: "0, -180px" }, { x: 1, y: 70, size: 84, turn: -20, a: "cream", drift: 0.15, from: "-160px, 0" }]} />
        <div className="wrap intro-in">
          <Shot slug="labs/machine-room-team" sizes="(max-width: 899px) 100vw, 58vw" focus="55% 40%" />
          <div className="label intro-label" data-reveal="right">
            <h2>SIMS College of Pharmacy</h2>
            <p>Part of the SIMS Group of Institutions, on the Vijayawada Road in Guntur. We train people who make medicines, test them and explain them to patients.</p>
            <dl>
              <div><dt>B.Pharm</dt><dd><b data-count="100">100</b> seats</dd></div>
              <div><dt>Pharm.D</dt><dd><b data-count="30">30</b> seats</dd></div>
              <div><dt>M.Pharm</dt><dd><b data-count="45">45</b> seats, three specialisations</dd></div>
              <div><dt>Approved by</dt><dd>PCI and AICTE</dd></div>
              <div><dt>Degree from</dt><dd>Acharya Nagarjuna University</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <TabletPress />

      <section className="courses" aria-labelledby="courses-title">
        <div className="wrap head"><h2 id="courses-title" data-reveal="left">Three ways into pharmacy</h2><p data-reveal="right">Start after 10+2, or go deeper after your B.Pharm.</p></div>
        <div className="shutters">
          {courseNav.map((c, i) => (
            <Link key={c.href} href={c.href} className="shutter" data-reveal={["left", "bottom", "right"][i]} style={delay(i * 110)}>
              <Photo slug={coursePhotos[i].slug} sizes="(max-width: 899px) 100vw, 50vw" focus={coursePhotos[i].focus} />
              <span className="shutter-text"><HexIcon name={c.icon} size={46} /><b>{c.label}</b><span>{c.full}</span><small>{c.years}. {c.note}.</small><span className="more">View course<Icon name="arrow" size={18} /></span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bench" aria-labelledby="bench-title"><div className="wrap">
        <div className="bench-top">
          <Shot slug="chemistry/models-on-the-table" sizes="(max-width: 899px) 100vw, 50vw" from="left" focus="50% 45%" />
          <div data-reveal="right"><h2 id="bench-title">Built by hand, read like a language</h2><p>Students build real drug molecules on the table, then learn to draw them. These are three of the models in the photo.</p><Button href="/laboratories" tone="line">Visit the laboratories</Button></div>
        </div>
        <ul className="mols">{molecules.map((m, i) => <li key={m.id} data-reveal="draw" style={delay(i * 250)}><Molecule name={m.id} title={m.name} /><h3>{m.name}</h3><p>{m.use}</p></li>)}</ul>
      </div></section>

      <section className="machines" id="machine-room" aria-labelledby="machines-title">
        <div className="wrap head"><h2 id="machines-title" data-reveal="left">Step into the machine room</h2><p data-reveal="right">Choose a machine to see what it does.</p></div>
        <MachineRoom photo={<Photo slug="labs/machine-room" sizes="(max-width: 899px) 180vw, 100vw" />} />
      </section>

      <section className="paths" aria-labelledby="paths-title">
        <Pills items={[{ x: 92, y: 10, size: 90, turn: -30, a: "green", b: "gold", drift: -0.12, from: "160px, 0" }, { x: 2, y: 78, size: 88, turn: 26, a: "gold", drift: 0.14, from: "-160px, 0" }]} />
        <div className="wrap paths-in">
          <div className="paths-copy" data-reveal="left"><h2 id="paths-title">Where pharmacy takes you</h2><p>Medicines need people at every step, from the factory floor to the hospital ward. Companies such as Divi&rsquo;s Laboratories, Episource and Omega Healthcare have recruited from our students.</p><Button href="/careers">Careers and placements</Button></div>
          <ul className="cells">{paths.map((p, i) => <li key={p.title} data-reveal={["top", "left", "right", "bottom"][i % 4]} style={{ ...delay(i * 80), "--i": i } as CSSProperties}><div className="cell"><HexIcon name={p.icon} size={42} /><h3>{p.title}</h3><p>{p.text}</p></div></li>)}</ul>
        </div>
      </section>

      <section className="head-of"><div className="wrap head-of-in">
        <Shot slug="people/principal" sizes="(max-width: 899px) 100vw, 56vw" from="hex" drift={0.03} focus="45% 30%" />
        <div className="label" data-reveal="right"><h2>Dr. B. Thangabalan</h2><p className="role">M.Pharm., Ph.D.<br />Professor and Principal</p><p>Leads teaching, research and student progress across all three pharmacy courses.</p><Button href="/about" tone="dark">About the college</Button></div>
      </div></section>

      <section className="join">
        <div className="join-photo"><div data-parallax="-0.08"><Photo slug="campus/walking-together" sizes="100vw" focus="50% 45%" /></div></div>
        <div className="wrap join-in"><div data-reveal="bottom"><h2>Come and see it for yourself</h2><p>Meet the teachers, walk through the labs and ask us anything.</p><div className="row"><Button href="/admissions">How to apply</Button><Button href="/contact" tone="line" icon="pin">Plan a visit</Button></div></div></div>
      </section>
    </>
  );
}
