import type { Language, SkillGroup } from "@/content/types";

export const languages = [
  {
    name: "Bahasa Indonesia",
    proficiency: "Native",
  },
  {
    name: "English",
    proficiency: "Professional Working Proficiency",
  },
] as const satisfies readonly Language[];

export const skillGroups = [
  {
    category: "Civil & Construction",
    items: [
      "Construction Quality Control",
      "Field Inspection",
      "Road Construction",
      "Soil Compaction",
      "Concrete Quality Control",
      "Aggregate Gradation",
      "Asphalt Pavement",
      "Cement Treated Base (CTB)",
    ],
  },
  {
    category: "Geotechnical Analysis",
    items: ["Plaxis 2D", "Geostudio"],
  },
  {
    category: "Structural & Modelling",
    items: ["AutoCAD", "Civil 3D", "SAP2000", "ETABS", "SketchUp."],
  },
  {
    category: "Soil Investigation",
    items: [
      "Triaxial Test",
      "Consolidation",
      "Direct Shear",
      "SPT & CPT Data Interpretation.",
    ],
  },
  {
    category: "Productivity Suite",
    items: ["Microsoft Office (Word, Excel, PowerPoint, Project)"],
  },
] as const satisfies readonly SkillGroup[];
