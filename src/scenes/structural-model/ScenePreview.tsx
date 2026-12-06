import { Component, lazy, Suspense, useState, type ReactNode } from "react";

import type { BuildingMode } from "./geometry/Building";

import "./scene.css";

const StructuralScene = lazy(() => import("./StructuralScene"));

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

export function ScenePreview() {
  const [mode, setMode] = useState<BuildingMode>("exterior");

  const supportsWebGL = typeof WebGL2RenderingContext !== "undefined";

  return (
    <div
      className="structural-scene-preview"
      role="group"
      aria-label="Conceptual 3D model preview"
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
            <StructuralScene mode={mode} />

            <div
              className="scene-mode-controls"
              role="group"
              aria-label="Model view"
            >
              <button
                type="button"
                aria-pressed={mode === "exterior"}
                onClick={() => setMode("exterior")}
              >
                <span>01</span>
                Exterior
              </button>

              <button
                type="button"
                aria-pressed={mode === "structure"}
                onClick={() => setMode("structure")}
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
