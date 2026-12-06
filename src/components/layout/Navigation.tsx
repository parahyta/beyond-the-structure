import { useEffect, useRef, useState } from "react";
import { sections, type SectionId } from "@/content/sections";

import "./navigation.css";

type NavigationProps = {
  chapter: SectionId;
};

export function Navigation({ chapter }: NavigationProps) {
  const [open, setOpen] = useState(false);

  const menuRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const profileActive = chapter === "summary" || chapter === "education";

  useEffect(() => {
    if (!open) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    function handleClick(event: MouseEvent) {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target) &&
        !toggleRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKey);
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("click", handleClick);
    };
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#summary">
        Skip to professional information
      </a>

      <header className="site-header">
        <a
          href="#hero"
          className="wordmark"
          aria-label="Beyond The Structure, back to introduction"
        >
          <span className="wordmark-symbol" aria-hidden="true" />

          <span className="wordmark-name">
            BEYOND
            <br />
            THE STRUCTURE<span className="text-copper">.</span>
          </span>
        </a>

        <span className="header-center">
          A personal engineering portfolio / 2026
        </span>

        <nav className="header-nav" aria-label="Main navigation">
          <a
            href="#summary"
            className={profileActive ? "active" : ""}
            aria-current={chapter === "summary" ? "location" : undefined}
          >
            Profile
          </a>

          <a
            href="#experience"
            className={`mobile-keep ${
              chapter === "experience" ? "active" : ""
            }`}
            aria-current={chapter === "experience" ? "location" : undefined}
          >
            Experience
          </a>

          <a
            href="#gallery"
            className={chapter === "gallery" ? "active" : ""}
            aria-current={chapter === "gallery" ? "location" : undefined}
          >
            Gallery
          </a>

          <a
            href="#contact"
            className={chapter === "contact" ? "active" : ""}
            aria-current={chapter === "contact" ? "location" : undefined}
          >
            Contact{" "}
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="inline"
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="index-toggle"
            aria-label={open ? "Close section index" : "Open section index"}
            aria-expanded={open}
            aria-controls="section-index"
            onClick={() => setOpen((value) => !value)}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="m18 6-12 12M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>
      </header>

      <nav
        ref={menuRef}
        id="section-index"
        className="index-menu"
        aria-label="Complete section index"
        hidden={!open}
      >
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={chapter === section.id ? "location" : undefined}
            onClick={() => setOpen(false)}
          >
            <span>{section.index}</span>
            {section.label}
          </a>
        ))}
      </nav>
    </>
  );
}
