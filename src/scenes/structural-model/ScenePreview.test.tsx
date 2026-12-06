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
import type { CameraCommand } from "./StructuralScene";

const { renderScene } = vi.hoisted(() => ({
  renderScene: vi.fn(),
}));

vi.mock("./StructuralScene", () => ({
  default: function MockStructuralScene({
    mode,
    interactive,
    command,
  }: {
    mode: BuildingMode;
    interactive: boolean;
    command: CameraCommand | null;
  }) {
    renderScene();

    return (
      <div
        data-testid="mock-structural-scene"
        data-mode={mode}
        data-interactive={String(interactive)}
        data-command={command?.action ?? "none"}
        data-command-id={command?.id ?? 0}
      >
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

    expect(
      screen.queryByRole("group", {
        name: "Camera controls",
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

  it("enables and disables manual camera interaction", async () => {
    render(<ScenePreview />);

    const scene = await screen.findByTestId("mock-structural-scene");

    const preview = screen.getByRole("group", {
      name: "Conceptual 3D model preview",
    });

    const explore = screen.getByRole("button", {
      name: "Explore 3D",
    });

    expect(explore).toHaveAttribute("aria-pressed", "false");

    expect(scene).toHaveAttribute("data-interactive", "false");

    fireEvent.click(explore);

    expect(explore).toHaveAttribute("aria-pressed", "true");

    expect(scene).toHaveAttribute("data-interactive", "true");

    expect(preview).toHaveAttribute("data-interactive", "true");

    fireEvent.click(explore);

    expect(scene).toHaveAttribute("data-interactive", "false");

    fireEvent.click(explore);

    fireEvent.keyDown(preview, {
      key: "Escape",
    });

    expect(explore).toHaveAttribute("aria-pressed", "false");

    expect(scene).toHaveAttribute("data-interactive", "false");
  });

  it("sends zoom and reset commands without changing the view mode", async () => {
    render(<ScenePreview />);

    const scene = await screen.findByTestId("mock-structural-scene");

    fireEvent.click(
      screen.getByRole("button", {
        name: /structure/i,
      }),
    );

    const zoomIn = screen.getByRole("button", {
      name: "Zoom in",
    });

    const zoomOut = screen.getByRole("button", {
      name: "Zoom out",
    });

    const reset = screen.getByRole("button", {
      name: "Reset camera view",
    });

    expect(scene).toHaveAttribute("data-command", "none");

    fireEvent.click(zoomIn);

    expect(scene).toHaveAttribute("data-command", "zoom-in");

    expect(scene).toHaveAttribute("data-command-id", "1");

    fireEvent.click(zoomIn);

    expect(scene).toHaveAttribute("data-command-id", "2");

    fireEvent.click(zoomOut);

    expect(scene).toHaveAttribute("data-command", "zoom-out");

    fireEvent.click(reset);

    expect(scene).toHaveAttribute("data-command", "reset");

    expect(scene).toHaveAttribute("data-mode", "structure");
  });

  it("supports keyboard controls only during active preview interaction", async () => {
    render(<ScenePreview />);

    const scene = await screen.findByTestId("mock-structural-scene");

    const preview = screen.getByRole("group", {
      name: "Conceptual 3D model preview",
    });

    const explore = screen.getByRole("button", {
      name: "Explore 3D",
    });

    fireEvent.keyDown(preview, {
      key: "ArrowLeft",
    });

    expect(scene).toHaveAttribute("data-command", "none");

    fireEvent.click(explore);

    fireEvent.keyDown(preview, {
      key: "ArrowLeft",
    });

    expect(scene).toHaveAttribute("data-command", "rotate-left");

    fireEvent.keyDown(preview, {
      key: "ArrowRight",
    });

    expect(scene).toHaveAttribute("data-command", "rotate-right");

    fireEvent.keyDown(preview, {
      key: "ArrowUp",
    });

    expect(scene).toHaveAttribute("data-command", "rotate-up");

    fireEvent.keyDown(preview, {
      key: "ArrowDown",
    });

    expect(scene).toHaveAttribute("data-command", "rotate-down");

    fireEvent.keyDown(preview, {
      key: "+",
    });

    expect(scene).toHaveAttribute("data-command", "zoom-in");

    fireEvent.keyDown(preview, {
      key: "-",
    });

    expect(scene).toHaveAttribute("data-command", "zoom-out");

    fireEvent.keyDown(preview, {
      key: "Home",
    });

    expect(scene).toHaveAttribute("data-command", "reset");

    fireEvent.keyDown(explore, {
      key: "ArrowLeft",
    });

    expect(scene).toHaveAttribute("data-command", "reset");
  });

  it("clears previous camera commands when switching architectural modes", async () => {
    render(<ScenePreview />);

    const scene = await screen.findByTestId("mock-structural-scene");

    fireEvent.click(
      screen.getByRole("button", {
        name: "Zoom in",
      }),
    );

    expect(scene).toHaveAttribute("data-command", "zoom-in");

    fireEvent.click(
      screen.getByRole("button", {
        name: /structure/i,
      }),
    );

    expect(scene).toHaveAttribute("data-mode", "structure");

    expect(scene).toHaveAttribute("data-command", "none");

    fireEvent.click(
      screen.getByRole("button", {
        name: /exterior/i,
      }),
    );

    expect(scene).toHaveAttribute("data-mode", "exterior");

    expect(scene).toHaveAttribute("data-command", "none");
  });
});
