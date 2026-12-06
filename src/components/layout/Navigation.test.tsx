import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Navigation } from "@/components/layout/Navigation";

afterEach(cleanup);

describe("Navigation", () => {
  it("renders the primary navigation and skip link", () => {
    render(<Navigation chapter="hero" />);

    const navigation = screen.getByRole("navigation", {
      name: "Main navigation",
    });

    expect(
      within(navigation).getByRole("link", { name: "Profile" }),
    ).toHaveAttribute("href", "#summary");

    expect(
      within(navigation).getByRole("link", { name: "Experience" }),
    ).toHaveAttribute("href", "#experience");

    expect(
      screen.getByRole("link", {
        name: "Skip to professional information",
      }),
    ).toHaveAttribute("href", "#summary");
  });

  it("opens and closes the complete section index", () => {
    render(<Navigation chapter="hero" />);

    const toggle = screen.getByRole("button", {
      name: "Open section index",
    });

    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);

    const index = screen.getByRole("navigation", {
      name: "Complete section index",
    });

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(within(index).getAllByRole("link")).toHaveLength(9);

    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(index).not.toBeVisible();
  });

  it("closes the index after selecting a section", () => {
    render(<Navigation chapter="hero" />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Open section index",
      }),
    );

    const index = screen.getByRole("navigation", {
      name: "Complete section index",
    });

    const link = within(index).getByRole("link", {
      name: /Professional Experience/,
    });

    expect(link).toHaveAttribute("href", "#experience");

    fireEvent.click(link);

    expect(index).not.toBeVisible();
  });

  it("closes the index on Escape and restores focus", () => {
    render(<Navigation chapter="hero" />);

    const toggle = screen.getByRole("button", {
      name: "Open section index",
    });

    fireEvent.click(toggle);

    const index = screen.getByRole("navigation", {
      name: "Complete section index",
    });

    const firstLink = within(index).getAllByRole("link")[0];

    firstLink.focus();

    fireEvent.keyDown(firstLink, {
      key: "Escape",
    });

    expect(index).not.toBeVisible();
    expect(toggle).toHaveFocus();
  });

  it("closes the index when clicking outside", () => {
    render(<Navigation chapter="hero" />);

    fireEvent.click(
      screen.getByRole("button", {
        name: "Open section index",
      }),
    );

    const index = screen.getByRole("navigation", {
      name: "Complete section index",
    });

    fireEvent.click(document.body);

    expect(index).not.toBeVisible();
  });

  it("updates the active link when the chapter changes", () => {
    const { rerender } = render(<Navigation chapter="experience" />);

    const experience = screen.getByRole("link", {
      name: "Experience",
    });

    expect(experience).toHaveAttribute("aria-current", "location");

    rerender(<Navigation chapter="gallery" />);

    expect(experience).not.toHaveAttribute("aria-current");

    expect(screen.getByRole("link", { name: "Gallery" })).toHaveAttribute(
      "aria-current",
      "location",
    );
  });
});
