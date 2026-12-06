import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ScenePreview } from "./ScenePreview";

import type { BuildingMode } from "./geometry/Building";

import type { AssemblyStage, AssemblyFocus } from "./geometry/assemblyStages";

import type { CameraCommand } from "./StructuralScene";

vi.mock("./StructuralScene", () => ({
  default: function MockStructuralScene({
    mode,
    stage,
    focus,
    interactive,
    command,
  }: {
    mode: BuildingMode;
    stage: AssemblyStage;
    focus: AssemblyFocus;
    interactive: boolean;
    command: CameraCommand | null;
  }) {
    return (
      <div
        data-testid="story-scene"
        data-mode={mode}
        data-stage={stage}
        data-focus={focus}
        data-interactive={String(interactive)}
        data-command={command?.action ?? "none"}
      >
        Structural story scene
      </div>
    );
  },
}));

beforeEach(() => {
  vi.stubGlobal("WebGL2RenderingContext", vi.fn());
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Structural storytelling", () => {
  it("synchronizes assembly stages and highlights in both scroll directions", async () => {
    const chapters = [
      ["hero", "exterior", "none"],
      ["summary", "structure", "frame"],
      ["education", "foundation", "foundation"],
      ["experience", "two-levels", "frame"],
      ["achievements", "structure", "roof"],
      ["certifications", "structure", "core"],
      ["skills", "exterior", "none"],
      ["gallery", "exterior", "none"],
      ["contact", "exterior", "none"],
    ] as const;

    const { rerender } = render(<ScenePreview chapter="hero" />);

    const scene = await screen.findByTestId("story-scene");

    for (const [chapter, stage, focus] of chapters) {
      rerender(<ScenePreview chapter={chapter} />);

      expect(scene).toHaveAttribute("data-stage", stage);

      expect(scene).toHaveAttribute("data-focus", focus);
    }

    for (const [chapter, stage, focus] of [...chapters].reverse()) {
      rerender(<ScenePreview chapter={chapter} />);

      expect(scene).toHaveAttribute("data-stage", stage);

      expect(scene).toHaveAttribute("data-focus", focus);
    }
  });

  it("supports chapter objects and falls back to hero for unknown chapters", async () => {
    const { rerender } = render(<ScenePreview chapter="unknown" />);

    const scene = await screen.findByTestId("story-scene");

    expect(scene).toHaveAttribute("data-stage", "exterior");

    expect(scene).toHaveAttribute("data-focus", "none");

    rerender(<ScenePreview chapter={{ id: "education" }} />);

    expect(scene).toHaveAttribute("data-stage", "foundation");

    expect(scene).toHaveAttribute("data-focus", "foundation");
  });

  it("pauses storytelling during manual exploration and resumes the current chapter", async () => {
    const { rerender } = render(<ScenePreview chapter="education" />);

    const scene = await screen.findByTestId("story-scene");

    const explore = screen.getByRole("button", {
      name: "Explore 3D",
    });

    fireEvent.click(explore);

    expect(scene).toHaveAttribute("data-interactive", "true");

    expect(scene).toHaveAttribute("data-focus", "none");

    rerender(<ScenePreview chapter="achievements" />);

    expect(scene).toHaveAttribute("data-stage", "foundation");

    fireEvent.click(explore);

    expect(scene).toHaveAttribute("data-interactive", "false");

    expect(scene).toHaveAttribute("data-stage", "foundation");

    fireEvent.click(
      screen.getByRole("button", {
        name: "Follow Story",
      }),
    );

    expect(scene).toHaveAttribute("data-stage", "structure");

    expect(scene).toHaveAttribute("data-focus", "roof");
  });

  it("preserves explicitly selected architectural modes across chapter changes", async () => {
    const { rerender } = render(<ScenePreview chapter="education" />);

    const scene = await screen.findByTestId("story-scene");

    fireEvent.click(
      screen.getByRole("button", {
        name: /structure/i,
      }),
    );

    expect(scene).toHaveAttribute("data-stage", "structure");

    expect(scene).toHaveAttribute("data-focus", "none");

    rerender(<ScenePreview chapter="skills" />);

    expect(scene).toHaveAttribute("data-stage", "structure");

    fireEvent.click(
      screen.getByRole("button", {
        name: /exterior/i,
      }),
    );

    expect(scene).toHaveAttribute("data-stage", "exterior");

    rerender(<ScenePreview chapter="certifications" />);

    expect(scene).toHaveAttribute("data-stage", "exterior");

    fireEvent.click(
      screen.getByRole("button", {
        name: "Follow Story",
      }),
    );

    expect(scene).toHaveAttribute("data-stage", "structure");

    expect(scene).toHaveAttribute("data-focus", "core");
  });

  it("pauses storytelling when camera tools are used without changing the assembly stage", async () => {
    const { rerender } = render(<ScenePreview chapter="experience" />);

    const scene = await screen.findByTestId("story-scene");

    fireEvent.click(
      screen.getByRole("button", {
        name: "Zoom in",
      }),
    );

    expect(scene).toHaveAttribute("data-command", "zoom-in");

    expect(scene).toHaveAttribute("data-stage", "two-levels");

    expect(scene).toHaveAttribute("data-focus", "none");

    rerender(<ScenePreview chapter="hero" />);

    expect(scene).toHaveAttribute("data-stage", "two-levels");

    fireEvent.click(
      screen.getByRole("button", {
        name: "Reset camera view",
      }),
    );

    expect(scene).toHaveAttribute("data-command", "reset");

    fireEvent.click(
      screen.getByRole("button", {
        name: "Follow Story",
      }),
    );

    expect(scene).toHaveAttribute("data-command", "none");

    expect(scene).toHaveAttribute("data-stage", "exterior");
  });
});
