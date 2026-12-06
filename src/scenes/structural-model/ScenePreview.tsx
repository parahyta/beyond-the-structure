import {
  Component,
  lazy,
  Suspense,
  useState,
  type ReactNode,
  type KeyboardEvent,
} from "react";

import type { BuildingMode } from "./geometry/Building";

import type { CameraAction, CameraCommand } from "./StructuralScene";

import { resolveChapterId, type SceneChapter } from "./camera/chapterPresets";

import {
  storyStages,
  storyFocuses,
  type AssemblyStage,
  type AssemblyFocus,
} from "./geometry/assemblyStages";

import "./scene.css";

const StructuralScene = lazy(() => import("./StructuralScene"));

const KEYBOARD_ACTIONS: Record<string, CameraAction | undefined> = {
  ArrowLeft: "rotate-left",
  ArrowRight: "rotate-right",
  ArrowUp: "rotate-up",
  ArrowDown: "rotate-down",
  "+": "zoom-in",
  "=": "zoom-in",
  "-": "zoom-out",
  Home: "reset",
};

function SceneFallback() {
  return (
    <div className="scene-fallback">
      <span>Structural model</span>
      <p>3D preview unavailable.</p>
    </div>
  );
}

class SceneErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = {
    failed: false,
  };

  static getDerivedStateFromError() {
    return {
      failed: true,
    };
  }

  render() {
    if (this.state.failed) {
      return <SceneFallback />;
    }

    return this.props.children;
  }
}

type ScenePreviewProps = {
  chapter?: SceneChapter;
};

export function ScenePreview({ chapter }: ScenePreviewProps) {
  const chapterId = resolveChapterId(chapter);

  const storyStage = storyStages[chapterId];

  const [manualStage, setManualStage] = useState<AssemblyStage | null>(null);

  const [interactive, setInteractive] = useState(false);

  const [command, setCommand] = useState<CameraCommand | null>(null);

  const followingStory = manualStage === null;

  const stage = manualStage ?? storyStage;

  const focus: AssemblyFocus = followingStory
    ? storyFocuses[chapterId]
    : "none";

  const mode: BuildingMode = stage === "exterior" ? "exterior" : "structure";

  const supportsWebGL = typeof WebGL2RenderingContext !== "undefined";

  function runCameraAction(action: CameraAction) {
    setManualStage(stage);

    setCommand((current) => ({
      id: (current?.id ?? 0) + 1,
      action,
    }));
  }

  function changeMode(nextMode: BuildingMode) {
    if (nextMode !== stage) {
      setCommand(null);
    }

    setManualStage(nextMode);
  }

  function toggleInteraction() {
    if (interactive) {
      setInteractive(false);
      return;
    }

    setManualStage(stage);
    setInteractive(true);
  }

  function resumeStory() {
    setInteractive(false);
    setCommand(null);
    setManualStage(null);
  }

  function handleKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      setInteractive(false);
      return;
    }

    if (!interactive || event.target !== event.currentTarget) {
      return;
    }

    const action = KEYBOARD_ACTIONS[event.key];

    if (action) {
      event.preventDefault();
      runCameraAction(action);
    }
  }

  return (
    <div
      className="structural-scene-preview"
      data-chapter={chapterId}
      data-stage={stage}
      data-focus={focus}
      data-suggested-mode={storyStage === "exterior" ? "exterior" : "structure"}
      data-following-story={followingStory}
      data-interactive={interactive}
      role="group"
      aria-label="Conceptual 3D model preview"
      tabIndex={supportsWebGL ? 0 : undefined}
      onKeyDown={handleKeyboard}
    >
      {supportsWebGL ? (
        <SceneErrorBoundary>
          <Suspense
            fallback={
              <div className="scene-fallback" role="status">
                Loading structural model...
              </div>
            }
          >
            <StructuralScene
              mode={mode}
              interactive={interactive}
              command={command}
              stage={stage}
              focus={focus}
            />

            {/* Camera tools */}
            <div
              className="scene-camera-tools"
              role="group"
              aria-label="Camera controls"
            >
              <button
                type="button"
                aria-label="Zoom out"
                title="Zoom out"
                onClick={() => runCameraAction("zoom-out")}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                </svg>
              </button>

              <button
                type="button"
                aria-label="Zoom in"
                title="Zoom in"
                onClick={() => runCameraAction("zoom-in")}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </button>

              <button
                type="button"
                aria-label="Reset camera view"
                title="Reset camera view"
                onClick={() => runCameraAction("reset")}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 4v6h6" />
                  <path d="M3.8 10a8 8 0 1 1 .7 7" />
                </svg>

                <span>Reset</span>
              </button>
            </div>

            {/* Story and manual interaction */}
            <div className="scene-interaction-controls">
              <button
                type="button"
                className="scene-follow-button"
                disabled={followingStory}
                onClick={resumeStory}
              >
                <span className="scene-follow-indicator" aria-hidden="true" />

                {followingStory ? "Following Story" : "Follow Story"}
              </button>

              <button
                type="button"
                className="scene-interaction-button"
                aria-label="Explore 3D"
                aria-pressed={interactive}
                onClick={toggleInteraction}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 7v5h-5M4 17v-5h5" />
                  <path d="M5.6 8a7.5 7.5 0 0 1 12.3-2L20 9M4 15l2.1 3a7.5 7.5 0 0 0 12.3-2" />
                </svg>

                {interactive ? "Done" : "Explore 3D"}
              </button>

              <p className="scene-interaction-hint" aria-live="polite">
                {interactive
                  ? "Drag to rotate · Scroll or pinch to zoom"
                  : followingStory
                    ? "Model follows the narrative"
                    : "Manual view"}
              </p>

              {interactive && (
                <p className="scene-interaction-hint">
                  Focus preview for keyboard controls
                </p>
              )}
            </div>

            {/* Architectural views */}
            <div
              className="scene-mode-controls"
              role="group"
              aria-label="Model view"
            >
              <button
                type="button"
                aria-pressed={mode === "exterior"}
                onClick={() => changeMode("exterior")}
              >
                <span>01</span>
                Exterior
              </button>

              <button
                type="button"
                aria-pressed={mode === "structure"}
                onClick={() => changeMode("structure")}
              >
                <span>02</span>
                Structure
              </button>
            </div>
          </Suspense>
        </SceneErrorBoundary>
      ) : (
        <SceneFallback />
      )}
    </div>
  );
}
