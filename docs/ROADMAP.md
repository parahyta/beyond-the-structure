# Development roadmap

**Target:** v2.0.0. Dates and dependency versions are intentionally not fixed until setup. Statuses below describe work in the new repository, not a prior design reference.

| ID | Task | Acceptance gate |
| --- | --- | --- |
| PLAN-001 | Product and content requirements | Reviewed PRD, scope and privacy rules |
| PLAN-002 | Design freeze | Visual baseline and interaction spec reviewed; capture screenshots |
| ARCH-001 | Architecture | Stack and boundaries reviewed |
| ENG-001 | Initialize repo | Documentation commit and main/dev branches |
| ENG-002 | Engineering environment | Minimal React app, Node/npm, lint, format, typecheck, tests and build |
| ENG-003 | CI | All required checks run on real PR |
| ENG-004 | Deployment | Vercel preview, integration and production configuration verified |
| UI-001 | Design foundation | Tokens, fonts and controls match baseline |
| UI-002 | Layout/navigation | Anchors, index, focus, responsive layout |
| UI-003 | Hero | Wordmark, typography, portrait slot and actions match baseline |
| CONTENT-001 | Typed content | Approved content schema and integrity tests |
| CONTENT-002 | Professional sections | All nine sections and complete approved CV content |
| 3D-001 | Scene setup | One canvas, camera, light, fallback |
| 3D-002 | Geometry | Procedural building and terrain fidelity |
| 3D-003 | Materials | Dark studio and coherent material/lighting |
| 3D-004 | Basic modes | Exterior, Structure, orbit/reset |
| MOTION-001 | Chapter story | Reversible basic transitions |
| RWD-001 | Mobile reading | Sticky model and all size controls |
| QA-001 | MVP validation | All M-01–M-07 criteria verified |
| RELEASE-001 | MVP | Approved v1.0.0 release/preview |
| 3D-005 | Exploded assembly | Distinct reversible component transforms |
| 3D-006 | Overlays and markers | Contextual labels and seven working anchors |
| MOTION-002 | Camera refinement | Smooth/manual/reduced-motion behavior |
| GALLERY-001 | Media | Approved data, portrait and gallery slots |
| GALLERY-002 | Gallery interaction | Filtering and accessible lightbox |
| PERF-001 | Performance | Measured baseline and documented improvements |
| A11Y-001 | Accessibility | Keyboard, focus, contrast, fallback and motion |
| QA-002 | Final validation | V2 requirements and owner content approval |
| RELEASE-002 | V2 | Verified production release and v2.0.0 tag |

For each task: learn the relevant concept, define acceptance criteria, implement on a small branch, review changes, test, and merge after checks pass. No fictitious issues, commits, tests or releases.
