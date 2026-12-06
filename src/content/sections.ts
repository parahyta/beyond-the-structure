export const sections = [
  { id: "hero", label: "Introduction", index: "01" },
  { id: "summary", label: "Professional Summary", index: "02" },
  { id: "education", label: "Education", index: "03" },
  { id: "experience", label: "Professional Experience", index: "04" },
  { id: "achievements", label: "Achievements", index: "05" },
  { id: "certifications", label: "Certifications", index: "06" },
  { id: "skills", label: "Languages & Skills", index: "07" },
  { id: "gallery", label: "Gallery", index: "08" },
  { id: "contact", label: "Contact", index: "09" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
