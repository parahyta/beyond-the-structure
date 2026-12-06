import { achievements } from "@/content/achievements";
import type { Achievement } from "@/content/types";

import { SectionLabel } from "./SectionLabel";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="content-section"
      aria-labelledby="achievements-title"
      tabIndex={-1}
    >
      <SectionLabel index="05">Achievements</SectionLabel>

      <h2 id="achievements-title">
        Research &amp;
        <br />
        recognition.
      </h2>

      {achievements.map((item: Achievement, index) => (
        <article
          key={item.id}
          className="award-entry"
          aria-labelledby={`${item.id}-title`}
        >
          <p className="award-meta">
            <span>RECORD {String(index + 1).padStart(2, "0")}</span>

            <span>{item.period}</span>
          </p>

          <h3 id={`${item.id}-title`}>{item.title}</h3>

          <p className="award-subtitle">{item.subtitle}</p>

          {item.description && (
            <p className="award-description">{item.description}</p>
          )}

          {item.doi && (
            <a
              className="doi-link"
              href={`https://doi.org/${item.doi}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>DOI: {item.doi}</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>
          )}
        </article>
      ))}
    </section>
  );
}
