/**
 * Career data displayed by ExperienceSection.
 * Keep newest roles first. Edit this file to update responsibilities later.
 */
export type ExperienceType = "Professional" | "Internship";

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  division?: string;
  period: string;
  startLabel: string;
  endLabel: string;
  type: ExperienceType;
  current?: boolean;
  highlights: string[];
  keywords: string[];
};

export const experiences: ExperienceItem[] = [
  {
    id: "wisewires",
    company: "WiseWires Co.Ltd",
    role: "QA Engineer",
    period: "January 2026 — Present",
    startLabel: "JAN 2026",
    endLabel: "PRESENT",
    type: "Professional",
    current: true,
    highlights: [
      "Execute Manual Tesing and Automated Testing for web and mobile applications to ensure software quality and functionality.",
    ],
    keywords: ["Software Quality Assurance", "QA Engineer"],
  },
  {
    id: "agate-porting",
    company: "Agate International",
    role: "Quality Assurance, Game Tester",
    division: "Porting Division",
    period: "December 2024 — January 2026",
    startLabel: "DEC 2024",
    endLabel: "JAN 2026",
    type: "Professional",
    highlights: [
      "Conducted initial assessments for new projects to be ported across multiple consoles, evaluating feasibility and identifying potential technical issues.",
      "Designed and created test cases based on game features to ensure proper implementation and functionality.",
      "Performed manual testing, including regression, compliance, performance, and functional testing on various Platforms such as Playstation, XBox, Nintendo Switch, PC, and Smartphone.",
      "Person in Charge (PIC) for one of the Virtual Reality projects within the QA team.",
    ],
    keywords: ["Game QA", "Console Porting", "VR", "Manual Testing"],
  },
  {
    id: "agate-gamification",
    company: "Agate International",
    role: "Quality Assurance, Game Tester",
    division: "Gamification Division",
    period: "June 2024 — November 2024",
    startLabel: "JUN 2024",
    endLabel: "NOV 2024",
    type: "Professional",
    highlights: [
      "Designed and developed comprehensive test cases for functional and non-functional software features.",
      "Assisted in preparing User Acceptance Testing (UAT) documentation to support thorough test coverage.",
      "Performed manual testing, including flow, regression, compatibility, performance, and functional testing.",
    ],
    keywords: ["Gamification", "UAT", "Test Cases", "Manual Testing"],
  },
  {
    id: "agate-internship",
    company: "Agate International",
    role: "Quality Assurance",
    division: "Porting Division Internship",
    period: "March 2024 — June 2024",
    startLabel: "MAR 2024",
    endLabel: "JUN 2024",
    type: "Internship",
    highlights: [
      "Developed an understanding of the QA environment and the tasks required to maintain quality in ported games.",
      "Followed structured QA workflows from planning to evaluation and gained experience testing across PS4, PS5, Nintendo Switch, and Xbox.",
      "Received a golden ticket in recognition of excellent performance and successful completion of the internship program.",
    ],
    keywords: ["Game QA", "Console Testing", "Internship"],
  },
  {
    id: "myeco-internship",
    company: "myECO Indonesia",
    role: "Research and Development Intern",
    period: "June 2022 — October 2022",
    startLabel: "JUN 2022",
    endLabel: "OCT 2022",
    type: "Internship",
    highlights: [
      "Developed a voice-activated smart light prototype using ESP8266.",
      "Built forecast usage models using LSTM algorithms for user behavior analysis.",
      "Learned PCB production processes, networking, and cloud computing basics.",
    ],
    keywords: ["Research & Development", "ESP8266", "LSTM"],
  },
];
