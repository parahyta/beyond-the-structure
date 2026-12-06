import { contact } from "@/content/contact";
import { profile } from "@/content/profile";

import { SectionLabel } from "@/features/professional/SectionLabel";

import "./contact.css";

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function ContactIcon({ label }: { label: "Email" | "Phone" | "LinkedIn" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {label === "Email" && (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m2 6 10 7L22 6" />
        </>
      )}

      {label === "Phone" && (
        <path d="M8 3H5a2 2 0 0 0-2 2 17 17 0 0 0 16 16 2 2 0 0 0 2-2v-3l-5-2-2 2a12 12 0 0 1-6-6l2-2Z" />
      )}

      {label === "LinkedIn" && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M8 10v7M8 7v.1M12 17v-7m0 3a3 3 0 0 1 6 0v4" />
        </>
      )}
    </svg>
  );
}

export function ContactSection() {
  const fullName = profile.nameLines.join(" ");

  const entries = [
    {
      label: "Email",
      value: contact.email,
      url: contact.email ? `mailto:${contact.email}` : null,
    },
    {
      label: "Phone",
      value: contact.phone,
      url: contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : null,
    },
    {
      label: "LinkedIn",
      value: contact.linkedin,
      url: contact.linkedin,
    },
  ] as const;

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
      tabIndex={-1}
    >
      <SectionLabel index="09">Contact</SectionLabel>

      <div className="contact-heading">
        <h2 id="contact-title">
          Beyond the structure.
          <br />
          {fullName}.
        </h2>

        <ArrowUpRight />
      </div>

      <div className="contact-list">
        {entries.map((entry) => (
          <div className="contact-item" key={entry.label}>
            <div className="contact-label">
              <ContactIcon label={entry.label} />

              {entry.label}
            </div>

            {entry.url && entry.value ? (
              <a
                href={entry.url}
                target={entry.label === "LinkedIn" ? "_blank" : undefined}
                rel={
                  entry.label === "LinkedIn" ? "noopener noreferrer" : undefined
                }
              >
                {entry.value}
              </a>
            ) : (
              <p>Pending public display approval</p>
            )}
          </div>
        ))}
      </div>

      {contact.cvUrl && (
        <a href={contact.cvUrl} className="contact-download" download>
          Download CV <ArrowUpRight />
        </a>
      )}

      <footer className="site-footer">
        <span>© 2026 {fullName}</span>

        <span>BEYOND THE STRUCTURE / {profile.location.toUpperCase()}</span>

        <a href="#hero">
          Back to top <ArrowUpRight />
        </a>
      </footer>
    </section>
  );
}
