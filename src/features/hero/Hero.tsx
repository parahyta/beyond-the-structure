import { profile } from "@/content/profile";

import "./hero.css";

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

export function Hero() {
  const [firstName, middleName, lastName] = profile.nameLines;
  const fullName = profile.nameLines.join(" ");

  return (
    <section
      id="hero"
      className="hero"
      aria-labelledby="hero-title"
      tabIndex={-1}
    >
      <div>
        <p className="eyebrow">
          <span className="mark" aria-hidden="true" />
          Beyond The Structure <span>/</span> Personal Portfolio
        </p>

        <h1 id="hero-title">
          <span className="hero-name-line">{firstName}</span>{" "}
          <span className="hero-name-line">{middleName}</span>{" "}
          <span className="hero-name-line">
            {lastName}
            <span className="hero-name-period">.</span>
          </span>
        </h1>

        <div className="hero-rule" aria-hidden="true" />

        <p className="hero-field">
          Civil Construction
          <br />
          Structural and Geotechnical Engineering
        </p>

        <p className="hero-location">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>

          {profile.location}
        </p>

        <div className="hero-actions">
          <a href="#experience" className="hero-button hero-button-editorial">
            Explore experience <ArrowUpRight />
          </a>

          <a href="#contact" className="hero-button hero-button-technical">
            Contact <ArrowUpRight />
          </a>
        </div>

        <div className="hero-personal">
          <div
            className="portrait-slot"
            role="img"
            aria-label="Portrait placeholder, authentic photograph pending"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="5" />
              <path d="M20 21a8 8 0 0 0-16 0" />
            </svg>

            <span>Portrait slot</span>
          </div>

          <p className="personal-label">
            <strong>{fullName}</strong>
            Authentic portrait pending
            <br />
            {profile.location}
          </p>
        </div>
      </div>

      <div className="hero-bottom">
        <a href="#summary" className="scroll-cue">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
          Scroll to explore
        </a>

        <span className="edition">PORTFOLIO / 2026</span>
      </div>
    </section>
  );
}
