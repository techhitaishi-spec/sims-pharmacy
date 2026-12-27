import type { Metadata } from "next";
import { Button, delay, NextStep, PageHero, Shot } from "@/components/ui";
import { happenings } from "@/data/college";

export const metadata: Metadata = { title: "Campus Life", description: "Classes, celebrations and news from SIMS College of Pharmacy, Guntur." };

export default function Campus() {
  return (
    <>
      <PageHero icon="leaf" title="Campus life" lead="Long practicals, full lecture halls, and days when everyone dresses up." photo="campus/dress-day" focus="50% 60%" />
      <section className="sec"><div className="wrap">
        <div className="head"><h2 data-reveal="left">Days at SIMS</h2><div data-reveal="right"><Button href="/gallery" tone="line">Open the gallery</Button></div></div>
        <div className="mosaic">
          <figure data-reveal="left"><Shot slug="students/a-laugh-at-the-bench" sizes="(max-width: 899px) 100vw, 60vw" focus="50% 40%" /><figcaption>A practical is easier with friends beside you.</figcaption></figure>
          <figure data-reveal="right"><Shot slug="classes/front-row-smile" sizes="(max-width: 899px) 100vw, 40vw" focus="60% 40%" /><figcaption>The front row, on a good day.</figcaption></figure>
          <figure data-reveal="left"><Shot slug="campus/avenue" sizes="(max-width: 899px) 100vw, 34vw" focus="50% 35%" /><figcaption>The avenue between the college blocks.</figcaption></figure>
          <figure data-reveal="right"><Shot slug="classes/writing" sizes="(max-width: 899px) 100vw, 60vw" focus="40% 60%" /><figcaption>Heads down in the lecture hall.</figcaption></figure>
        </div>
      </div></section>
      <section className="sec sec-brown"><div className="wrap duo duo-narrow"><h2 data-reveal="left">Recent news</h2>
        <ol className="news">{happenings.map((h, i) => <li key={h.title} data-reveal="right" style={delay(i * 60)}><time>{h.date}</time><div><h3>{h.title}</h3><p>{h.text}</p></div></li>)}</ol>
      </div></section>
      <NextStep title="Spend a day with us" text="Sit in on a class, meet the students and see the labs." />
    </>
  );
}
