import type { Metadata } from "next";
import { AdmissionForm } from "@/components/AdmissionForm";
import { CourseFinder } from "@/components/CourseFinder";
import { Pills } from "@/components/Medicine";
import { delay, PageHero, Shot } from "@/components/ui";

export const metadata: Metadata = { title: "Admissions", description: "How to join B.Pharm, Pharm.D or M.Pharm at SIMS College of Pharmacy, Guntur. AP EAPCET college code SIMS." };

const steps = [
  { title: "Check your eligibility", text: "Use the course finder above, or ask us if your subjects are different." },
  { title: "Write the entrance exam", text: "AP EAPCET for B.Pharm and Pharm.D. GPAT or AP PGECET for M.Pharm." },
  { title: "Choose SIMS in counselling", text: "Our AP EAPCET college code is SIMS." },
  { title: "Bring your certificates", text: "Mark sheets, transfer certificate, rank card, Aadhaar and photographs." },
];

export default function Admissions() {
  return (
    <>
      <PageHero icon="form" title="Admissions" lead="Find the right course, then send us a question. We will guide you from there." photo="classes/question-time" focus="50% 30%" />
      <section className="sec"><div className="wrap"><h2 data-reveal="left">What have you studied?</h2><CourseFinder /></div></section>
      <section className="sec sec-brown">
        <Pills items={[{ x: 92, y: 8, size: 86, turn: -26, a: "cream", b: "gold", drift: -0.1, from: "160px, 0" }]} />
        <div className="wrap"><h2 data-reveal="left">How to join</h2><ol className="route">{steps.map((s, i) => <li key={s.title} data-reveal={i % 2 ? "bottom" : "top"} style={delay(i * 90)}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol></div>
      </section>
      <section className="sec sec-label" id="enquiry"><div className="wrap duo">
        <div><h2 data-reveal="left">Send an enquiry</h2><p className="soft" data-reveal="left">Ask about seats, fees, hostel or transport. Leave your number so we can call you back.</p><Shot slug="students/listening" sizes="(max-width: 899px) 100vw, 40vw" from="left" focus="50% 40%" className="shot-tall" /></div>
        <div data-reveal="right"><AdmissionForm /></div>
      </div></section>
    </>
  );
}
