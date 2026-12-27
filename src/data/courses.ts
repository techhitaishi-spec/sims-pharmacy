export type Stage = { name: string; title: string; subjects: string[] };
export type Course = {
  slug: string; short: string; full: string; lead: string; hero: string; focus?: string; side: string; sideFocus?: string;
  facts: [string, string][]; stagesTitle: string; stagesNote: string; stages: Stage[]; leadsTitle: string; leads: string[]; topic: string;
};

/** Subjects follow the Pharmacy Council of India course regulations. */
export const courses: Course[] = [
  {
    slug: "b-pharm", short: "B.Pharm", full: "Bachelor of Pharmacy", topic: "B.Pharm",
    lead: "Four years that take you from the chemistry of a drug to the finished tablet, capsule or injection.",
    hero: "classes/lecture-hall", focus: "50% 45%", side: "labs/at-the-tablet-press", sideFocus: "60% 50%",
    facts: [["Duration", "4 years, 8 semesters"], ["Seats", "100"], ["You need", "10+2 with Physics, Chemistry and Biology or Mathematics"], ["Entry", "AP EAPCET, college code SIMS"], ["University", "Acharya Nagarjuna University"]],
    stagesTitle: "What you study, year by year", stagesNote: "Pop open a year to see its main subjects.",
    stages: [
      { name: "Year 1", title: "The body and the basics", subjects: ["Human Anatomy and Physiology", "Pharmaceutics", "Pharmaceutical Analysis", "Inorganic and Organic Chemistry", "Biochemistry", "Pathophysiology"] },
      { name: "Year 2", title: "How drugs behave", subjects: ["Physical Pharmaceutics", "Pharmaceutical Microbiology", "Pharmaceutical Engineering", "Medicinal Chemistry", "Pharmacology", "Pharmacognosy"] },
      { name: "Year 3", title: "Making medicines", subjects: ["Industrial Pharmacy", "Pharmacology", "Herbal Drug Technology", "Biopharmaceutics and Pharmacokinetics", "Pharmaceutical Biotechnology", "Quality Assurance"] },
      { name: "Year 4", title: "Practice and project", subjects: ["Instrumental Methods of Analysis", "Pharmacy Practice", "Novel Drug Delivery Systems", "Biostatistics and Research Methodology", "Social and Preventive Pharmacy", "Practice School and project work"] },
    ],
    leadsTitle: "After B.Pharm", leads: ["Medicine manufacturing and quality control", "Hospital and community pharmacy", "Medical coding and health data", "Drug regulatory work", "M.Pharm, MBA or study abroad"],
  },
  {
    slug: "pharm-d", short: "Pharm.D", full: "Doctor of Pharmacy", topic: "Pharm.D",
    lead: "Six years centred on the patient: which medicine, how much, and what to watch for.",
    hero: "library/by-the-window", focus: "50% 40%", side: "library/student-with-textbook", sideFocus: "50% 40%",
    facts: [["Duration", "6 years, the last one an internship"], ["Seats", "30"], ["You need", "10+2 with Physics, Chemistry and Biology or Mathematics, or a D.Pharm"], ["Entry", "AP EAPCET, college code SIMS"], ["University", "Acharya Nagarjuna University"]],
    stagesTitle: "Six years, step by step", stagesNote: "Pop open a year to see its main subjects.",
    stages: [
      { name: "Year 1", title: "Foundations", subjects: ["Human Anatomy and Physiology", "Pharmaceutics", "Medicinal Biochemistry", "Pharmaceutical Organic Chemistry", "Pharmaceutical Inorganic Chemistry"] },
      { name: "Year 2", title: "Disease and drugs", subjects: ["Pathophysiology", "Pharmaceutical Microbiology", "Pharmacognosy and Phytopharmaceuticals", "Pharmacology I", "Community Pharmacy", "Pharmacotherapeutics I"] },
      { name: "Year 3", title: "Treatment", subjects: ["Pharmacology II", "Pharmaceutical Analysis", "Pharmacotherapeutics II", "Pharmaceutical Jurisprudence", "Medicinal Chemistry", "Pharmaceutical Formulations"] },
      { name: "Year 4", title: "In the hospital", subjects: ["Pharmacotherapeutics III", "Hospital Pharmacy", "Clinical Pharmacy", "Biostatistics and Research Methodology", "Biopharmaceutics and Pharmacokinetics", "Clinical Toxicology"] },
      { name: "Year 5", title: "Research and clerkship", subjects: ["Clinical Research", "Pharmacoepidemiology and Pharmacoeconomics", "Clinical Pharmacokinetics and Drug Monitoring", "Clerkship", "Project work"] },
      { name: "Year 6", title: "Internship", subjects: ["A full year of internship", "Ward rounds with the care team", "Patient counselling", "Drug information and safety reporting"] },
    ],
    leadsTitle: "After Pharm.D", leads: ["Clinical pharmacist in a hospital", "Clinical research and trials", "Drug safety and pharmacovigilance", "Medical writing", "Higher study and practice abroad"],
  },
  {
    slug: "m-pharm", short: "M.Pharm", full: "Master of Pharmacy", topic: "M.Pharm Pharmaceutics",
    lead: "Two years to go deep in one field, with a research project of your own.",
    hero: "labs/evaporator-questions", focus: "50% 38%", side: "library/teacher-at-the-shelves", sideFocus: "60% 35%",
    facts: [["Duration", "2 years, 4 semesters"], ["Seats", "15 in each specialisation"], ["You need", "B.Pharm"], ["Entry", "GPAT or AP PGECET"], ["University", "Acharya Nagarjuna University"]],
    stagesTitle: "Choose your specialisation", stagesNote: "Pop open a specialisation to see what it covers.",
    stages: [
      { name: "Pharmaceutics", title: "Design the dose", subjects: ["Drug Delivery Systems", "Modern Pharmaceutics", "Regulatory Affairs", "Advanced Biopharmaceutics and Pharmacokinetics", "Computer Aided Drug Development", "Cosmetics and Cosmeceuticals"] },
      { name: "Analysis", title: "Prove the quality", subjects: ["Modern Pharmaceutical Analytical Techniques", "Advanced Pharmaceutical Analysis", "Pharmaceutical Validation", "Advanced Instrumental Analysis", "Bio-Analytical Techniques", "Quality Control and Quality Assurance"] },
      { name: "Pharmacology", title: "Understand the effect", subjects: ["Advanced Pharmacology", "Pharmacological and Toxicological Screening", "Cellular and Molecular Pharmacology", "Principles of Drug Discovery", "Clinical Research and Pharmacovigilance"] },
    ],
    leadsTitle: "After M.Pharm", leads: ["Formulation research and development", "Analytical and quality laboratories", "Regulatory affairs", "Teaching", "Ph.D. research"],
  },
];
export const getCourse = (slug: string) => { const c = courses.find((x) => x.slug === slug); if (!c) throw new Error(`Unknown course: ${slug}`); return c; };
