import type { Experience } from "@/content/types";

export const experiences = [
  {
    id: "trans-pulau-laut",
    title: "Central Trans-Pulau Laut Road Construction Project",
    period: "July 2026 – Present",
    role: "QC Inspector",
    organization: "PT PP (Persero) Tbk, Divisi Infrastruktur 1",
    responsibilities: [
      "Conduct field quality inspections for road construction works in accordance with project specifications and quality requirements.",
      "Monitor soil compaction, field density, concrete compressive strength, aggregate gradation, and asphalt pavement quality.",
      "Participate in Dynamic Cone Penetrometer (DCP) testing to evaluate in-situ soil strength and support field quality assessment.",
      "Participate in Job Mix Formula (JMF) preparation and evaluation for asphalt mixtures to ensure compliance with project technical specifications.",
      "Participate in Cement Treated Base (CTB) quality control, gaining practical exposure to cement-stabilized pavement construction.",
      "Coordinate with site, laboratory, and construction teams to identify quality issues, verify corrective actions, and maintain quality documentation.",
    ],
  },
  {
    id: "ded-bojonegoro",
    title: "Detailed Engineering Design (DED) Bojonegoro Road Project",
    period: "May 2026 – July 2026",
    role: "Geotechnical Engineering",
    organization: "Universitas Gadjah Mada",
    responsibilities: [
      "Prepared comprehensive soil investigation reports along the alignment for the Detailed Engineering Design (DED) of the Bojonegoro Road Project, analyzing boring log and CPT data across 18 kilometers of road alignment.",
      "Performed embankment stability and deformation analysis using the Finite Element Method (FEM) via numerical modeling.",
      "Provided engineering justifications and soil improvement/reinforcement recommendations based on in-situ soil parameters.",
    ],
  },
  {
    id: "sekolah-rakyat",
    title: "Retaining Wall Design for Sekolah Rakyat Phase II, Malang",
    period: "Dec 2025 – Jan 2026",
    role: "Geotechnical Engineering",
    organization: "Freelance",
    responsibilities: [
      "Tasked with the geotechnical design and comparative analysis of multiple retaining wall systems, including gabion, cantilever, and Mechanically Stabilized Earth (MSE) walls for the Sekolah Rakyat Phase II Project in Malang, East Java.",
      "Developed 3 distinct design iterations for the MSE wall and performed comprehensive stability analyses through manual calculations and numerical modeling to ensure the Safety Factor (SF) met technical standards.",
      "Interpreted soil investigation data (Sondir and Bore Log) to establish precise soil parameters for optimized retaining wall design.",
      "Provided technical recommendations that led to the selection of the cantilever wall design for final project implementation based on safety and site-specific evaluations.",
    ],
  },
  {
    id: "bumi-cendikia",
    title: "Bumi Cendikia Sleman Boarding School Project, Yogyakarta",
    period: "Oct 2025 – Jan 2026",
    role: "Field Supervisor",
    organization: "PT Prakarsa Mahakarya Abadi",
    responsibilities: [
      "Served in a dual capacity as both site executioner and supervisor, directly managing labor teams and directing daily field operations for the Bumi Cendikia Sleman Boarding School project.",
      "Ensured all construction activities strictly followed working drawings and technical specifications through meticulous onsite supervision and direction of workers.",
      "Conducted regular work measurements (opname) and maintained comprehensive daily progress reports and field documentation to ensure project transparency and accuracy.",
      "Performed continuous quality inspections and verified construction outputs at the site level to maintain high standards of quality control and regulatory compliance.",
    ],
  },
  {
    id: "harita-nickel",
    title: "Wetland & Sedimentation Pond Design for Harita Nickel Masterplan",
    period: "Oct – Nov 2025",
    role: "Geotechnical Engineering",
    organization: "Universitas Gadjah Mada",
    responsibilities: [
      "Conducted critical stability and seepage analyses for sedimentation ponds and wetland embankments as part of the Harita Nickel Masterplan development.",
      "Utilized GeoStudio software to perform advanced numerical modeling, ensuring that the designs achieved the required Safety Factor (SF) and maintained seepage rates below specified regulatory requirements.",
    ],
  },
  {
    id: "geotechnical-laboratory",
    title: "Geotechnical Laboratory Courses, Yogyakarta",
    period: "2024 – 2025",
    role: "Teaching Assistant",
    organization:
      "Civil Engineering Department, Vocational School, Universitas Gadjah Mada",
    responsibilities: [
      "Selected to manage four geotechnical laboratory courses, guiding over 100 students in laboratory testing, field investigations, and design.",
      "Soil Mechanics Laboratory Course (2024): Supervising the testing of soil properties (Atterberg limits, gradation, compaction, CBR)",
      "Soil Investigation Practical Course (2024): Oversee testing in the Soil Mechanics Laboratory, including mechanical property assessments such as direct shear, triaxial, and consolidation tests, as well as field investigations like CPT and SPT.",
      "Foundation Engineering Practical Course (2025): Providing assistance on the deep foundation and retaining wall structure design project.",
      "Soil Improvement Practicum Course (2025): Facilitating in performing soil improvement based on the existing soil conditions.",
    ],
  },
  {
    id: "soil-investigation-kalimantan",
    title:
      "Soil Investigation Project, Long Apari & Long Pahangai, East Kalimantan",
    period: "Dec 2024",
    role: "Geotechnical Engineering",
    organization: "Universitas Gadjah Mada",
    responsibilities: [
      "Work on a comprehensive soil investigation report for project sites in Long Pahangai and Long Apari, East Kalimantan.",
      "Analyzed soil parameters from field and laboratory test data to provide recommendations for suitable foundation types.",
    ],
  },
] as const satisfies readonly Experience[];

export type ExperienceId = (typeof experiences)[number]["id"];
