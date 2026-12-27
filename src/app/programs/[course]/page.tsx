import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { Pills } from "@/components/Medicine";
import { StagePicker } from "@/components/StagePicker";
import { Button, NextStep, PageHero, Shot } from "@/components/ui";
import { courses, getCourse } from "@/data/courses";
import { courseNav } from "@/data/site";

type Props = { params: Promise<{ course: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => courses.map((c) => ({ course: c.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCourse((await params).course);
  return { title: `${c.short}, ${c.full}`, description: `${c.full} at SIMS College of Pharmacy, Guntur. ${c.lead}` };
}

export default async function CoursePage({ params }: Props) {
  const c = getCourse((await params).course);
  const nav = courseNav.find((n) => n.href.endsWith(c.slug))!;
  return (
    <>
      <PageHero icon={nav.icon} title={c.full} lead={c.lead} photo={c.hero} focus={c.focus}><div className="row"><Button href={`/admissions?course=${encodeURIComponent(c.topic)}#enquiry`} tone="dark">Enquire about {c.short}</Button></div></PageHero>
      <section className="sec"><div className="wrap duo">
        <div><h2 data-reveal="left">{c.short} at a glance</h2><dl className="facts" data-reveal="left">{c.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
        <Shot slug={c.side} sizes="(max-width: 899px) 100vw, 50vw" focus={c.sideFocus} />
      </div></section>
      <section className="sec sec-brown">
        <Pills items={[{ x: 91, y: 5, size: 92, turn: 28, a: "gold", b: "green", drift: -0.1, from: "160px, 0" }]} />
        <div className="wrap"><div className="head"><h2 data-reveal="left">{c.stagesTitle}</h2><p data-reveal="right">{c.stagesNote}</p></div><StagePicker stages={c.stages} /></div>
      </section>
      <section className="sec"><div className="wrap duo">
        <h2 data-reveal="left">{c.leadsTitle}</h2>
        <ul className="ticks">{c.leads.map((l) => <li key={l} data-reveal="right"><Icon name="check" size={20} />{l}</li>)}</ul>
      </div></section>
      <NextStep title={`Interested in ${c.short}?`} text="Tell us your marks and what you hope to do. We will help you with the next step." topic={c.topic} />
    </>
  );
}
