import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { App } from "@/app/App";
import { sections } from "@/content/sections";

afterEach(cleanup);

describe("App", () => {
  it("renders the main heading in the main landmark", () => {
    render(<App />);

    const main = screen.getByRole("main");

    expect(main).toContainElement(
      screen.getByRole("heading", {
        level: 1,
        name: "Beyond The Structure",
      }),
    );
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
});
