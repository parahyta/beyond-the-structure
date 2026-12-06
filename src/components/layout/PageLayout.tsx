import type { ReactNode } from "react";
import { sections, type SectionId } from "@/content/sections";

import "./layout.css";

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
  const currentSection =
    sections.find((section) => section.id === chapter) ?? sections[0];

  return (
    <main className="page-shell">
      <div className="narrative">
        <div className="narrative-copy">
          {hero}
          {children}
        </div>

        <aside
          className="model-column"
          aria-label="Conceptual architectural model"
        >
          <div className="model-panel">
            <div className="model-topline">
              <p className="model-figure">
                Fig. 01 / <strong>Structural study</strong>
                <br />
                {currentSection.index} — {currentSection.label}
              </p>

              <span className="model-status">Conceptual assembly</span>
            </div>

            <div className="model-placeholder">
              <p>Structural model</p>
              <span>Implementation pending</span>
            </div>

            <div className="model-footer">
              <span>Conceptual model — not to scale.</span>
            </div>
          </div>
        </aside>
      </div>

      {afterNarrative}
    </main>
  );
}
