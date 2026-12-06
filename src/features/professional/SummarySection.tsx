import { professionalSummary } from "@/content/summary";
import { SectionLabel } from "./SectionLabel";

export function SummarySection() {
  return (
    <section
      id="summary"
      className="content-section"
      aria-labelledby="summary-title"
      tabIndex={-1}
    >
      <SectionLabel index="02">Professional Summary</SectionLabel>

      <h2 id="summary-title">
        A foundation in
        <br />
        civil engineering.
      </h2>

      <p className="summary-text">{professionalSummary}</p>
    </section>
  );
}
