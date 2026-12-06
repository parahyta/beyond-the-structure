import { experiences, type ExperienceId } from "@/content/experience";

import { SectionLabel } from "./SectionLabel";

type ExperienceSectionProps = {
  activeExperienceId: ExperienceId | null;
};

export function ExperienceSection({
  activeExperienceId,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="content-section"
      aria-labelledby="experience-title"
      tabIndex={-1}
    >
      <div className="experience-intro">
        <SectionLabel index="04">Professional Experience</SectionLabel>

        <h2 id="experience-title">
          From analysis
          <br />
          to the field.
        </h2>
      </div>

      {experiences.map((experience, index) => {
        const isActive = activeExperienceId === experience.id;

        return (
          <article
            key={experience.id}
            id={experience.id}
            className={`experience-entry${isActive ? " current" : ""}`}
            aria-labelledby={`${experience.id}-title`}
            aria-current={isActive ? "location" : undefined}
            tabIndex={-1}
          >
            <p className="experience-date">
              <span>{experience.period}</span>

              <span>EXP. {String(index + 1).padStart(2, "0")}</span>
            </p>

            <h3 id={`${experience.id}-title`}>{experience.title}</h3>

            <p className="experience-role">
              {experience.role}
              <span>{experience.organization}</span>
            </p>

            <ul>
              {experience.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          </article>
        );
      })}
    </section>
  );
}
