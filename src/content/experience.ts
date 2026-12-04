/**
 * Work experience and education, rendered by the Experience and Education
 * sections. Newest first.
 */

export type ExperienceItem = {
  role: string;
  org: string;
  /** Display string, e.g. "2026" or "Nov 2026 — Present". */
  period: string;
  highlights: string[];
  /** Short skill tags shown under the bullets. */
  tags?: string[];
};

export type EducationItem = {
  degree: string;
  school: string;
  period: string;
  /** Honors shown as highlighted badges under the school. */
  awards?: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Assistant Software Engineer & QA Tester",
    org: "THEKHTECH INC",
    period: "Nov 2026 — Present",
    highlights: [
      "Perform QA testing and bug hunting across multiple web and mobile applications in the company's project portfolio",
      "Write clear bug reports with steps to reproduce, expected vs. actual results, and supporting screenshots",
      "Report performance issues and other findings to help the development team prioritize fixes",
      "Assist in updating and maintaining the company's web and mobile applications",
    ],
    tags: ["QA Testing", "Bug Reporting", "Performance Testing", "Web & Mobile"],
  },
  {
    role: "Software Developer Intern",
    org: "JBM Electro Ventures",
    period: "Aug 2026 — Nov 2026",
    highlights: [
      "Optimized the performance of a live e-commerce platform",
      "Debugged and fixed bugs found in the production system",
      "Improved mobile responsiveness across the platform",
      "Wrote unit tests to verify that new features and updates worked as expected",
    ],
    tags: ["Performance Optimization", "Debugging", "Responsive Design", "Unit Testing"],
  },
];

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "Jose Rizal Memorial State University – Tampilisan Campus",
    period: "2022 — 2026",
    awards: ["Programmer of the Year"],
  },
];
