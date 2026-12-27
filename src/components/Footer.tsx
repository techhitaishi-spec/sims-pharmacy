import Link from "next/link";
import { site } from "@/data/site";
import { Icon } from "./Icon";
import { PillBelt } from "./Medicine";

const columns = [
  { title: "The College", links: [["About the College", "/about"], ["Laboratories", "/laboratories"], ["Campus life", "/campus"], ["Photo Gallery", "/gallery"]] },
  { title: "Study", links: [["B.Pharm", "/programs/b-pharm"], ["Pharm.D", "/programs/pharm-d"], ["M.Pharm", "/programs/m-pharm"]] },
  { title: "Join us", links: [["Admissions", "/admissions"], ["Careers", "/careers"], ["Contact Us", "/contact"]] },
];

/** Laid out like the other SIMS college footers, with a belt of medicines running along the top. */
export function Footer() {
  return (
    <footer className="foot">
      <PillBelt />
      <div className="wrap foot-in">
        <div className="foot-brand">
          <Link href="/" aria-label={`${site.name}, home`}><img src="/sims-crest.webp" width={48} height={64} alt="" loading="lazy" /><span><b>SIMS</b>College of Pharmacy</span></Link>
          <ul>
            <li><a href={site.phones[0].href}><Icon name="phone" size={16} />{site.phones[0].label}</a></li>
            <li><a href={`mailto:${site.email}`}><Icon name="mail" size={16} />{site.email}</a></li>
            <li><a href={site.directions} target="_blank" rel="noreferrer"><Icon name="pin" size={16} />Mangaldas Nagar, Guntur 522001</a></li>
          </ul>
        </div>
        {columns.map((col) => <nav key={col.title} aria-label={col.title}><h2>{col.title}</h2><ul>{col.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>)}
      </div>
      <div className="foot-end"><div className="wrap"><p>© {new Date().getFullYear()} {site.name}, {site.group}</p><a href={site.groupUrl} target="_blank" rel="noreferrer">SIMS Group website</a></div></div>
    </footer>
  );
}
