import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ScenePreview } from "./ScenePreview";
import type { BuildingMode } from "./geometry/Building";

const { renderScene } = vi.hoisted(() => ({
  renderScene: vi.fn(),
}));

vi.mock("./StructuralScene", () => ({
  default: function MockStructuralScene({ mode }: { mode: BuildingMode }) {
    renderScene();

    return (
      <div data-testid="mock-structural-scene" data-mode={mode}>
        Structural scene ready
      </div>
    );
  },
}));

beforeEach(() => {
  renderScene.mockReset();

  vi.stubGlobal("WebGL2RenderingContext", vi.fn());
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("ScenePreview", () => {
  it("renders a fallback when WebGL2 is unavailable", () => {
    vi.stubGlobal("WebGL2RenderingContext", undefined);

    render(<ScenePreview />);

    expect(
      screen.getByRole("group", {
        name: "Conceptual 3D model preview",
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("3D preview unavailable.")).toBeVisible();

    expect(renderScene).not.toHaveBeenCalled();

    expect(
      screen.queryByRole("group", {
        name: "Model view",
      }),
    ).not.toBeInTheDocument();
  });

  it("shows a loading state before rendering the scene", async () => {
    let pending = true;
    let release!: () => void;

    const readiness = new Promise<void>((resolve) => {
      release = resolve;
    });

    renderScene.mockImplementation(() => {
      if (pending) {
        throw readiness;
      }
    });

    render(<ScenePreview />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Loading structural model...",
    );

    await act(async () => {
      pending = false;
      release();
    });

    expect(await screen.findByTestId("mock-structural-scene")).toBeVisible();

    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("isolates scene errors from professional content", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);

    renderScene.mockImplementation(() => {
      throw new Error("Simulated WebGL failure");
    });

    render(
      <main>
        <h1>Professional Summary</h1>

        <ScenePreview />

        <p>Professional content remains accessible.</p>
      </main>,
    );

    expect(await screen.findByText("3D preview unavailable.")).toBeVisible();

    expect(
      screen.getByRole("heading", {
        name: "Professional Summary",
      }),
    ).toBeVisible();

    expect(
      screen.getByText("Professional content remains accessible."),
    ).toBeVisible();
  });

  it("switches between exterior and structure modes", async () => {
    render(<ScenePreview />);

    const scene = await screen.findByTestId("mock-structural-scene");

    const exterior = screen.getByRole("button", {
      name: /exterior/i,
    });

    const structure = screen.getByRole("button", {
      name: /structure/i,
    });

    expect(exterior).toHaveAttribute("aria-pressed", "true");

    expect(structure).toHaveAttribute("aria-pressed", "false");

    expect(scene).toHaveAttribute("data-mode", "exterior");

    fireEvent.click(structure);

    expect(structure).toHaveAttribute("aria-pressed", "true");

    expect(exterior).toHaveAttribute("aria-pressed", "false");

    expect(scene).toHaveAttribute("data-mode", "structure");

    fireEvent.click(exterior);

    expect(exterior).toHaveAttribute("aria-pressed", "true");

    expect(structure).toHaveAttribute("aria-pressed", "false");

    expect(scene).toHaveAttribute("data-mode", "exterior");
  });
});
