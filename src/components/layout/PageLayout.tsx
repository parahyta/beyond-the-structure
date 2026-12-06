import { useState, type ReactNode } from "react";
import { sections, type SectionId } from "@/content/sections";

import "./layout.css";

type MobileModelState = "compact" | "expanded" | "minimized";

type PageLayoutProps = {
  chapter: SectionId;
  hero: ReactNode;
  children: ReactNode;
  afterNarrative: ReactNode;
};

export function PageLayout({
  chapter,
  hero,
  children,
  afterNarrative,
}: PageLayoutProps) {
  const [mobileState, setMobileState] = useState<MobileModelState>("compact");

  const currentSection =
    sections.find((section) => section.id === chapter) ?? sections[0];

  const isExpanded = mobileState === "expanded";
  const isMinimized = mobileState === "minimized";

  return (
    <main className="page-shell" data-mobile-state={mobileState}>
      <div className="narrative">
        {hero}

        <aside
          className="model-column"
          data-mobile-state={mobileState}
          aria-label="Conceptual architectural model"
        >
          <div className="model-panel">
            <div className="mobile-model-bar">
              <span>
                {currentSection.index} — {currentSection.label}
                {" · Conceptual model"}
              </span>
              <div
                className="mobile-model-actions"
                role="group"
                aria-label="Model display size"
              >
                <button
                  type="button"
                  aria-label={
                    isExpanded
                      ? "Compact model"
                      : isMinimized
                        ? "Restore model to expanded size"
                        : "Expand model"
                  }
                  aria-controls="studio-preview"
                  onClick={() =>
                    setMobileState(isExpanded ? "compact" : "expanded")
                  }
                >
                  {isExpanded ? "Compact" : isMinimized ? "Restore" : "Expand"}
                </button>

                <button
                  type="button"
                  aria-label={isMinimized ? "Show model" : "Hide model"}
                  aria-controls="studio-preview"
                  aria-expanded={!isMinimized}
                  onClick={() =>
                    setMobileState(isMinimized ? "compact" : "minimized")
                  }
                >
                  {isMinimized ? "Show" : "Hide"}
                </button>
              </div>
            </div>

            <div className="model-topline">
              <p className="model-figure">
                Fig. 01 / <strong>Structural study</strong>
                <br />
                {currentSection.index} — {currentSection.label}
              </p>

              <span className="model-status">Conceptual assembly</span>
            </div>

            <div id="studio-preview" className="model-placeholder">
              <p>Structural model</p>
              <span>Implementation pending</span>

              <span className="mobile-model-disclaimer">
                Conceptual model — not to scale.
              </span>
            </div>

            <div className="model-footer">
              <span>Conceptual model — not to scale.</span>
            </div>
          </div>
        </aside>

        <div className="narrative-copy">{children}</div>
      </div>

      {afterNarrative}
    </main>
  );
}
