import type { HexIconName } from "@/components/HexIcon";

export const site = {
  name: "SIMS College of Pharmacy",
  group: "SIMS Group of Institutions",
  groupUrl: "https://www.simscollege.ac.in/",
  phones: [
    { label: "+91 98495 03803", href: "tel:+919849503803" },
    { label: "0863 222 5201", href: "tel:+918632225201" },
  ],
  email: "pharmacy@simscollege.ac.in",
  address: "Mangaldas Nagar, Vijayawada Road, Guntur, Andhra Pradesh 522001",
  directions: "https://www.google.com/maps/search/?api=1&query=SIMS+College+of+Pharmacy+Guntur",
  map: "https://www.google.com/maps?q=SIMS+College+of+Pharmacy+Guntur&output=embed",
};

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export type NavItem = { label: string; href: string; icon: HexIconName };

/** The bar shows the first three on the left of the crest and the rest on the right. */
export const navLeft: NavItem[] = [
  { label: "About", href: "/about", icon: "shield" },
  { label: "Laboratories", href: "/laboratories", icon: "flask" },
];
export const navRight: NavItem[] = [
  { label: "Admissions", href: "/admissions", icon: "form" },
  { label: "Careers", href: "/careers", icon: "case" },
  { label: "Campus", href: "/campus", icon: "leaf" },
  { label: "Contact", href: "/contact", icon: "pin" },
];
export const courseNav: (NavItem & { full: string; years: string; note: string })[] = [
  { label: "B.Pharm", full: "Bachelor of Pharmacy", years: "4 years", note: "After 10+2 with science", href: "/programs/b-pharm", icon: "pills" },
  { label: "Pharm.D", full: "Doctor of Pharmacy", years: "6 years", note: "Five years of study, one of internship", href: "/programs/pharm-d", icon: "stethoscope" },
  { label: "M.Pharm", full: "Master of Pharmacy", years: "2 years", note: "Three specialisations", href: "/programs/m-pharm", icon: "molecule" },
];
export const menuTiles: NavItem[] = [
  { label: "Home", href: "/", icon: "mortar" }, ...navLeft, ...courseNav, navRight[0], navRight[1], navRight[2],
  { label: "Gallery", href: "/gallery", icon: "photo" }, navRight[3],
];
