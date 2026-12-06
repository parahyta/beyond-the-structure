import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { profile } from "@/content/profile";
import { App } from "@/app/App";
import { sections } from "@/content/sections";
import { education } from "@/content/education";
import { professionalSummary } from "@/content/summary";
import { experiences } from "@/content/experience";
import { ExperienceSection } from "@/features/professional/ExperienceSection";
import { achievements } from "@/content/achievements";
import { certifications } from "@/content/certifications";
import { languages, skillGroups } from "@/content/skills";
import { contact } from "@/content/contact";
import { galleryItems } from "@/content/gallery";
import { GallerySection } from "@/features/gallery/GallerySection";

afterEach(cleanup);

describe("App", () => {
  it("renders the profile heading in the main landmark", () => {
    render(<App />);

    const main = screen.getByRole("main");
    const heading = screen.getByRole("heading", {
      level: 1,
    });

    expect(main).toContainElement(heading);

    for (const name of profile.nameLines) {
      expect(heading).toHaveTextContent(name);
    }
  });

  it("renders all nine section anchors", () => {
    render(<App />);

    for (const section of sections) {
      expect(document.getElementById(section.id)).toBeInTheDocument();
    }
  });

  it("keeps Gallery and Contact outside the sticky narrative", () => {
    render(<App />);

    const narrative = document.querySelector(".narrative");

    expect(narrative).toBeInTheDocument();

    expect(document.getElementById("hero")?.closest(".narrative")).toBe(
      narrative,
    );

    expect(document.getElementById("skills")?.closest(".narrative")).toBe(
      narrative,
    );

    expect(
      document.getElementById("gallery")?.closest(".narrative"),
    ).toBeNull();

    expect(
      document.getElementById("contact")?.closest(".narrative"),
    ).toBeNull();
  });

  it("expands and compacts the mobile studio", () => {
    render(<App />);

    const main = screen.getByRole("main");

    expect(main).toHaveAttribute("data-mobile-state", "compact");

    fireEvent.click(screen.getByLabelText("Expand model"));

    expect(main).toHaveAttribute("data-mobile-state", "expanded");

    fireEvent.click(screen.getByLabelText("Compact model"));

    expect(main).toHaveAttribute("data-mobile-state", "compact");
  });

  it("hides and shows the mobile studio without removing its content", () => {
    render(<App />);

    const main = screen.getByRole("main");
    const preview = document.getElementById("studio-preview");

    expect(preview).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Hide model"));

    expect(main).toHaveAttribute("data-mobile-state", "minimized");

    expect(document.getElementById("studio-preview")).toBe(preview);

    fireEvent.click(screen.getByLabelText("Show model"));

    expect(main).toHaveAttribute("data-mobile-state", "compact");
  });

  it("restores a minimized studio to expanded size", () => {
    render(<App />);

    const main = screen.getByRole("main");

    fireEvent.click(screen.getByLabelText("Hide model"));

    fireEvent.click(screen.getByLabelText("Restore model to expanded size"));

    expect(main).toHaveAttribute("data-mobile-state", "expanded");
  });

  it("provides direct access to professional experience", () => {
    render(<App />);

    expect(
      screen.getByRole("link", {
        name: "Explore experience",
      }),
    ).toHaveAttribute("href", "#experience");
  });
  it("renders an accessible profile portrait", () => {
    render(<App />);

    const portrait = screen.getByRole("img", {
      name: `Portrait of ${profile.nameLines.join(" ")}`,
    });

    expect(portrait).toBeInTheDocument();
    expect(portrait).toHaveAttribute("src");
  });
  it("renders the complete professional summary", () => {
    render(<App />);

    const summary = screen.getByRole("region", {
      name: /A foundation in/,
    });

    expect(summary).toHaveTextContent(professionalSummary);
  });

  it("renders all education information", () => {
    render(<App />);

    const educationSection = screen.getByRole("region", {
      name: "The foundation.",
    });

    for (const value of Object.values(education)) {
      expect(educationSection).toHaveTextContent(value);
    }
  });
  it("renders every professional experience and responsibility", () => {
    render(<App />);

    const section = screen.getByRole("region", {
      name: /From analysis/,
    });

    expect(within(section).getAllByRole("article")).toHaveLength(
      experiences.length,
    );

    for (const experience of experiences) {
      const entry = within(section).getByRole("article", {
        name: experience.title,
      });

      expect(entry).toHaveAttribute("id", experience.id);

      expect(entry).toHaveTextContent(experience.period);
      expect(entry).toHaveTextContent(experience.role);
      expect(entry).toHaveTextContent(experience.organization);

      const items = within(entry).getAllByRole("listitem");

      expect(items).toHaveLength(experience.responsibilities.length);

      experience.responsibilities.forEach((responsibility, index) => {
        expect(items[index]).toHaveTextContent(responsibility);
      });
    }
  });

  it("highlights the selected professional experience", () => {
    const first = experiences[0];
    const second = experiences[1];

    const { rerender } = render(
      <ExperienceSection activeExperienceId={first.id} />,
    );

    const firstEntry = screen.getByRole("article", {
      name: first.title,
    });

    expect(firstEntry).toHaveClass("current");

    rerender(<ExperienceSection activeExperienceId={second.id} />);

    expect(firstEntry).not.toHaveClass("current");

    expect(
      screen.getByRole("article", {
        name: second.title,
      }),
    ).toHaveClass("current");
  });
  it("renders all achievements and publication links", () => {
    render(<App />);

    const section = screen.getByRole("region", {
      name: /Research &/,
    });

    expect(within(section).getAllByRole("article")).toHaveLength(
      achievements.length,
    );

    for (const item of achievements) {
      const entry = within(section).getByRole("article", {
        name: item.title,
      });

      expect(entry).toHaveTextContent(item.period);
      expect(entry).toHaveTextContent(item.subtitle);

      if ("description" in item) {
        expect(entry).toHaveTextContent(item.description);
      }

      if ("doi" in item) {
        const link = within(entry).getByRole("link", {
          name: `DOI: ${item.doi}`,
        });

        expect(link).toHaveAttribute("href", `https://doi.org/${item.doi}`);

        expect(link).toHaveAttribute("target", "_blank");

        expect(link).toHaveAttribute("rel", "noopener noreferrer");
      }
    }
  });

  it("renders all professional certifications", () => {
    render(<App />);

    const section = screen.getByRole("region", {
      name: /credentials\./,
    });

    expect(within(section).getAllByRole("article")).toHaveLength(
      certifications.length,
    );

    for (const item of certifications) {
      const entry = within(section).getByRole("article", {
        name: item.title,
      });

      expect(entry).toHaveTextContent(item.year);

      if ("issuer" in item) {
        expect(entry).toHaveTextContent(item.issuer);
      }

      if ("registration" in item) {
        expect(entry).toHaveTextContent(`Reg No: ${item.registration}`);
      }
    }
  });
  it("renders all language proficiency records", () => {
    render(<App />);

    const section = screen.getByRole("region", {
      name: /The technical/,
    });

    for (const language of languages) {
      expect(
        within(section).getByText(
          `${language.name} (${language.proficiency})`,
          { exact: true },
        ),
      ).toBeInTheDocument();
    }
  });

  it("renders all technical skill groups and their items", () => {
    render(<App />);

    const section = screen.getByRole("region", {
      name: /The technical/,
    });

    expect(
      within(section).getAllByRole("heading", {
        level: 3,
      }),
    ).toHaveLength(skillGroups.length);

    for (const group of skillGroups) {
      expect(
        within(section).getByRole("heading", {
          name: group.category,
          level: 3,
        }),
      ).toBeInTheDocument();

      expect(
        within(section).getByText(group.items.join(" · "), { exact: true }),
      ).toBeInTheDocument();
    }
  });
  it("renders Gallery and Contact sections", () => {
    render(<App />);

    expect(
      screen.getByRole("region", {
        name: /Field notes/,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("region", {
        name: /Beyond the structure\./i,
      }),
    ).toBeInTheDocument();
  });

  it("renders documentation slots in development mode", () => {
    render(<GallerySection showSlots />);

    for (const item of galleryItems) {
      expect(
        screen.getByRole("img", {
          name: item.alt,
        }),
      ).toBeInTheDocument();
    }
  });

  it("excludes unapproved photographs in public mode", () => {
    render(<GallerySection showSlots={false} />);

    const approved = galleryItems.filter(
      (item) => item.approved && item.imageUrl,
    );

    for (const item of galleryItems) {
      const image = screen.queryByRole("img", {
        name: item.alt,
      });

      if (item.approved && item.imageUrl) {
        expect(image).toBeInTheDocument();
      } else {
        expect(image).not.toBeInTheDocument();
      }
    }

    if (approved.length === 0) {
      expect(
        screen.getByText("No approved photographs available."),
      ).toBeInTheDocument();
    }
  });

  it("renders approved contact actions and back-to-top navigation", () => {
    render(<App />);

    const section = screen.getByRole("region", {
      name: /Beyond the structure\./i,
    });

    const entries = [
      {
        label: "Email",
        value: contact.email,
      },
      {
        label: "Phone",
        value: contact.phone,
      },
      {
        label: "LinkedIn",
        value: contact.linkedin,
      },
    ];

    for (const entry of entries) {
      expect(
        within(section).getByText(entry.label, {
          exact: true,
        }),
      ).toBeInTheDocument();

      if (entry.value) {
        expect(
          within(section).getByRole("link", {
            name: entry.value,
          }),
        ).toBeInTheDocument();
      }
    }

    if (!contact.cvUrl) {
      expect(
        within(section).queryByRole("link", {
          name: "Download CV",
        }),
      ).not.toBeInTheDocument();
    }

    expect(
      within(section).getByRole("link", {
        name: "Back to top",
      }),
    ).toHaveAttribute("href", "#hero");
  });
});
