import { describe, expect, it } from "vitest";

import { achievements } from "@/content/achievements";
import { certifications } from "@/content/certifications";
import { education } from "@/content/education";
import { experiences } from "@/content/experience";
import { languages, skillGroups } from "@/content/skills";
import { professionalSummary } from "@/content/summary";

function expectNonBlank(...values: string[]) {
  for (const value of values) {
    expect(value.trim()).not.toBe("");
  }
}

function expectUniqueIds(items: readonly { id: string }[]) {
  const ids = items.map((item) => item.id);

  expect(new Set(ids).size).toBe(ids.length);

  for (const id of ids) {
    expect(id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  }
}

describe("Professional content", () => {
  it("provides a non-empty professional summary", () => {
    expectNonBlank(professionalSummary);
  });

  it("provides all required education fields", () => {
    expectNonBlank(
      education.institution,
      education.period,
      education.degree,
      education.academicResult,
      education.focus,
    );
  });

  it("uses unique and valid content identifiers", () => {
    expectUniqueIds(experiences);
    expectUniqueIds(achievements);
    expectUniqueIds(certifications);
  });

  it("provides complete professional experience entries", () => {
    expect(experiences.length).toBeGreaterThan(0);

    for (const experience of experiences) {
      expectNonBlank(
        experience.title,
        experience.period,
        experience.role,
        experience.organization,
      );

      expect(experience.responsibilities.length).toBeGreaterThan(0);

      expectNonBlank(...experience.responsibilities);
    }
  });

  it("provides valid achievement records", () => {
    expect(achievements.length).toBeGreaterThan(0);

    for (const achievement of achievements) {
      expectNonBlank(
        achievement.title,
        achievement.period,
        achievement.subtitle,
      );

      if ("description" in achievement) {
        expectNonBlank(achievement.description);
      }
    }
  });

  it("provides valid certification records", () => {
    expect(certifications.length).toBeGreaterThan(0);

    for (const certification of certifications) {
      expectNonBlank(certification.title, certification.year);

      if ("issuer" in certification) {
        expectNonBlank(certification.issuer);
      }
    }
  });

  it("provides valid language proficiency records", () => {
    expect(languages.length).toBeGreaterThan(0);

    for (const language of languages) {
      expectNonBlank(language.name, language.proficiency);
    }

    const names = languages.map((language) => language.name);

    expect(new Set(names).size).toBe(names.length);
  });

  it("provides valid technical skill groups", () => {
    expect(skillGroups.length).toBeGreaterThan(0);

    for (const group of skillGroups) {
      expectNonBlank(group.category);

      expect(group.items.length).toBeGreaterThan(0);

      expectNonBlank(...group.items);

      expect(new Set(group.items).size).toBe(group.items.length);
    }

    const categories = skillGroups.map((group) => group.category);

    expect(new Set(categories).size).toBe(categories.length);
  });
});
