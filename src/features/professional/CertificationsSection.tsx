import { certifications } from "@/content/certifications";
import type { Certification } from "@/content/types";

import { SectionLabel } from "./SectionLabel";

function CertificateIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M9 15l2 2 4-4" />
    </svg>
  );
}

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="content-section"
      aria-labelledby="certifications-title"
      tabIndex={-1}
    >
      <SectionLabel index="06">Certifications</SectionLabel>

      <h2 id="certifications-title">
        Professional
        <br />
        credentials.
      </h2>

      {certifications.map((item: Certification) => (
        <article
          key={item.id}
          className="certificate"
          aria-labelledby={`${item.id}-title`}
        >
          <CertificateIcon />

          <div>
            <h3 id={`${item.id}-title`}>{item.title}</h3>

            {item.issuer && <p>{item.issuer}</p>}

            {item.registration && (
              <p className="private-note">Reg No: {item.registration}</p>
            )}
          </div>

          <span className="certificate-year">{item.year}</span>
        </article>
      ))}
    </section>
  );
}
