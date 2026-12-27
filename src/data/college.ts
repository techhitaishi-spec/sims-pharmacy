import type { HexIconName } from "@/components/HexIcon";

/** Positions are percentages on the machine room photo. Names are the ones on the machines' own labels. */
export const machines: { name: string; x: number; y: number; text: string }[] = [
  { name: "Manual sieve shaker", x: 42.2, y: 37.5, text: "Sorts powder by particle size, so every batch flows and mixes the same way." },
  { name: "Single punch tablet machine", x: 48.9, y: 43.5, text: "Presses one tablet at a time. Turn the wheel and you feel the compression yourself." },
  { name: "Ball mill", x: 49.4, y: 57.5, text: "Grinds a drug to fine powder with tumbling steel balls." },
  { name: "Tablet coating pan", x: 59.9, y: 36.5, text: "Tumbles tablets while a coating dries on them, to mask taste or protect the drug." },
  { name: "Friability tester", x: 57.2, y: 49, text: "Drops tablets again and again to see how much they chip." },
  { name: "Dissolution apparatus", x: 75.8, y: 51, text: "Measures how quickly a tablet releases its medicine at body temperature." },
  { name: "Capsule filling machine", x: 88, y: 64, text: "A hand-operated plate that fills and closes a tray of capsules in one go." },
];

export const approvals = [
  { short: "PCI", name: "Pharmacy Council of India", text: "Approves the college's pharmacy courses" },
  { short: "AICTE", name: "All India Council for Technical Education", text: "Approves the college" },
  { short: "ANU", name: "Acharya Nagarjuna University, Guntur", text: "Affiliates the college and awards the degrees" },
];

export const paths: { title: string; text: string; icon: HexIconName }[] = [
  { title: "Manufacturing", text: "Run the lines that make tablets, capsules and injections.", icon: "pills" },
  { title: "Quality control", text: "Test every batch before it reaches a patient.", icon: "flask" },
  { title: "Hospital pharmacy", text: "Work with doctors on safe, correct doses.", icon: "stethoscope" },
  { title: "Clinical research", text: "Help prove that a new medicine works.", icon: "syringe" },
  { title: "Drug safety", text: "Track side effects and keep patients protected.", icon: "shield" },
  { title: "Community pharmacy", text: "Run a pharmacy and advise your own town.", icon: "bottle" },
  { title: "Research and teaching", text: "Go on to M.Pharm, Ph.D. and academic work.", icon: "molecule" },
];

export const drives = [
  { name: "Divi's Laboratories", text: "On-campus drive for final-year students in June 2024, with a written test, interviews and offers on the day." },
  { name: "Episource", text: "Online drive in June 2024 for medical coding roles." },
  { name: "Omega Healthcare", text: "Campus drives in March and April 2023." },
  { name: "V Care Solutions", text: "Campus recruitment for pharmacy graduates." },
];

export const happenings = [
  { date: "20 September 2025", title: "Graduation Day 2025", text: "SIMS graduates, pharmacy among them, received their degrees." },
  { date: "1 July 2024", title: "MoU with PIPER, Guntur", text: "An agreement with Priyadarshini Institute of Pharmaceutical Education and Research to work together on teaching and research." },
  { date: "18 June 2024", title: "MoU with Siddhartha Institute", text: "Joint projects, shared resources and workshops with Siddhartha Institute of Pharmaceutical Sciences, Narasaraopet." },
  { date: "June 2024", title: "Divi's campus drive", text: "Final-year students sat a written test and interviews on campus." },
  { date: "5 April 2024", title: "World Health Day quiz", text: "Students marked World Health Day with a quiz competition." },
];
