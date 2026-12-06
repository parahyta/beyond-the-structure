import { languages, skillGroups } from "@/content/skills";

import { SectionLabel } from "./SectionLabel";

import "./skills.css";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="content-section"
      aria-labelledby="skills-title"
      tabIndex={-1}
    >
      <SectionLabel index="07">Languages &amp; Skills</SectionLabel>

      <h2 id="skills-title">
        The technical
        <br />
        toolkit.
      </h2>

      <div className="languages">
        {languages.map((language) => (
          <p key={language.name}>
            {language.name} ({language.proficiency})
          </p>
        ))}
      </div>

      {skillGroups.map((group) => (
        <div className="skill-group" key={group.category}>
          <h3>{group.category}</h3>
          <p>{group.items.join(" · ")}</p>
        </div>
      ))}
    </section>
  );
}
