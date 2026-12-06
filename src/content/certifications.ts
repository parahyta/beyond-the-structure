import type { Certification } from "@/content/types";

export const certifications = [
  {
    id: "bnsp-geotechnics",
    title:
      "Certificate of Competency in Construction Services – Associate Expert in Geotechnics (Fresh Graduate) - Level 7",
    year: "2025",
    issuer: "Issued by Indonesia Professional Certification Authority (BNSP)",
    registration: "Pending public display approval",
  },
  {
    id: "tevocs",
    title: "Test of English for Vocational Student (Tevocs)",
    year: "2025",
  },
  {
    id: "bim-digital-twins",
    title: "BIM & Digital Twins AR/VR Certified Program – MSIB Batch 6",
    year: "2024",
  },
] as const satisfies readonly Certification[];
