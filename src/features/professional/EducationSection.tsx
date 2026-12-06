import { education } from "@/content/education";
import { SectionLabel } from "./SectionLabel";

export function EducationSection() {
  return (
    <section
      id="education"
      className="content-section"
      aria-labelledby="education-title"
      tabIndex={-1}
    >
      <SectionLabel index="03">Education</SectionLabel>

      <h2 id="education-title">The foundation.</h2>

      <p className="education-period">{education.period}</p>

      <h3 className="education-institution">{education.institution}</h3>

      <p className="education-degree">{education.degree}</p>

      <div className="education-details">
        <p>{education.academicResult}</p>
        <p>{education.focus}</p>
      </div>
    </section>
  );
}
