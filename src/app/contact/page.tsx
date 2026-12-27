import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icon";
import { Button, PageHero } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Phone, email and directions for SIMS College of Pharmacy, Mangaldas Nagar, Guntur." };

export default function Contact() {
  return (
    <>
      <PageHero icon="pin" title="Contact us" lead="Call, write or walk in. We are on the Vijayawada Road in Guntur." photo="campus/college-block" focus="50% 30%" />
      <section className="sec"><div className="wrap duo">
        <div><h2 data-reveal="left">Reach the college</h2>
          <ul className="reach" data-reveal="left">
            {site.phones.map((p) => <li key={p.href}><Icon name="phone" /><a href={p.href}>{p.label}</a></li>)}
            <li><Icon name="mail" /><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><Icon name="pin" /><span>{site.name}<br />{site.address}</span></li>
          </ul>
          <Button href={site.directions} icon="pin">Get directions</Button></div>
        <div className="map" data-reveal="right"><iframe src={site.map} title="Map showing SIMS College of Pharmacy, Guntur" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
      </div></section>
      <section className="sec sec-label" id="message"><div className="wrap duo">
        <div data-reveal="left"><h2>Write to us</h2><p className="soft">For admissions, a campus visit, or a question for the Drug Information Centre.</p></div>
        <div data-reveal="right"><EnquiryForm kind="contact" /></div>
      </div></section>
    </>
  );
}
