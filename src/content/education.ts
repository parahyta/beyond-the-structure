import type { Education } from "@/content/types";

export const education = {
  institution: "Universitas Gadjah Mada, Yogyakarta",
  period: "Aug 2021 – Aug 2025",
  degree:
    "Bachelor of Applied Engineering in Engineering and Technology for Civil Construction",
  academicResult: "GPA 3.74 of 4.00 (Honors: Cum Laude)",
  focus: "Focus: Structural and Geotechnical Engineering.",
} as const satisfies Education;
