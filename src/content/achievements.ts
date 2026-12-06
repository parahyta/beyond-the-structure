import type { Achievement } from "@/content/types";

export const achievements = [
  {
    id: "wuicace-2025",
    title: "International Conference Presenter",
    period: "Oct 2025",
    subtitle: "The 3rd WUICACE, Universitas Warmadewa",
    description:
      'Published a scientific paper in IOP Conference Series: Earth and Environmental Science (DOI:10.1088/1755-1315/1589/1/012038) titled "Investigation of soil behavior around modular interlocking retaining wall systems using particle image velocimetry under static loading" (Presented at the 3rd WUICACE, Universitas Warmadewa).',
    doi: "10.1088/1755-1315/1589/1/012038",
  },
  {
    id: "science-2024",
    title: "National Scientific Paper Competition SCIENCE 2024",
    period: "2024",
    subtitle: "2nd Place",
  },
  {
    id: "public-works-2024",
    title: "Polytechnic of Public Works Scientific Paper Competition",
    period: "2024",
    subtitle: "1st Place.",
  },
  {
    id: "science-2023",
    title: "National Scientific Paper Competition SCIENCE 2023",
    period: "2023",
    subtitle: "1st Place",
    description:
      "Topic: Geotechnical analysis of Clayshale soil behavior for the Nusantara Capital City (IKN) construction.",
  },
] as const satisfies readonly Achievement[];
