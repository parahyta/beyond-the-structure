# Product Requirements Document

**Version:** 2.0 | **Status:** Planning baseline | **Release target:** V2

## Purpose and audience

Provide a memorable, recruiter-first professional portfolio for a civil construction engineering graduate with structural and geotechnical engineering interests. Support employers and professional collaborators in finding qualifications, work history, technical skills, research, credentials, and approved contact channels quickly. The main visual is a conceptual procedural structure, not evidence of real engineering work.

## Success criteria

A recruiter can identify the candidate's background and most recent experience, find skills and credentials, and locate authorized contact/CV actions within a short screening session. Target a 60-second screening walkthrough; validate with actual users rather than claim a measured result in advance. All content remains accessible without 3D.

## Information architecture

One English-language page: Hero; Professional Summary; Education; Professional Experience; Achievements; Certifications; Languages & Skills; Gallery; Contact. Preserve original CV order, complete approved wording and all entries. See [Content specification](CONTENT_SPEC.md).

## MVP (v1.0)

| ID | Requirement | Acceptance criterion |
| --- | --- | --- |
| M-01 | Complete approved content | 9 sections, 1 summary, 1 education entry, 7 experiences/26 bullets, 4 achievements, 3 certifications, 2 languages, 5 skill groups; compare to source |
| M-02 | Design fidelity | Preserve Monochrome Brutalism + Dark Studio, navigation, wordmark, hierarchy, editorial layout and model composition |
| M-03 | Procedural scene | One 3D scene, exterior/structure views, orbit/reset, conceptual disclaimer; no external model |
| M-04 | Scroll and responsive | Desktop split layout; sticky compact mobile model through Skills, with expand/compact/hide/show; release before Gallery; normal page scroll |
| M-05 | Recruiter access | Experience visible in mobile navigation; complete section index; hidden model reading mode; approved contact/CV actions only |
| M-06 | Media slots | Portrait and truthful gallery empty state; approved media only in public build |
| M-07 | Quality | Formatting, lint, type, test, build; accessible controls, reduced motion, fallback, preview validation |

## V2 (v2.0) — required final scope

| ID | Requirement | Acceptance criterion |
| --- | --- | --- |
| V2-01 | Exploded mode | Floors, facade, frames and foundation move independently and reversibly; camera fits every mode |
| V2-02 | Technical interaction | Contextual annotations, selected model parts, 7 experience markers linking to exact content, blueprint overlay |
| V2-03 | Refined motion | Chapter-aware camera, scene state and manual override; reverse scroll, no gesture trapping |
| V2-04 | Documentation gallery | Approved images, category filters, accessible lightbox, keyboard controls and meaningful captions |
| V2-05 | Quality and release | CV comparison, responsive real-device and fallback checks, accessibility, performance review and owner approval |

## Exclusions

No authentication, database, CMS, server API, contact form, actual engineering calculations, unvalidated structural simulations, external 3D models, or fictional project evidence. No mandatory interaction to read the CV.

## Release dependencies

Owner approval of publishable data, images and downloadable CV; rights to reused material; confirmed runtime and dependency versions; completed QA. Design direction is approved by the developer; portfolio-owner approval and real-device verification remain pending.
