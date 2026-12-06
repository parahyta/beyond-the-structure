# Engineering guidance

## Read before changing code

Read `docs/PRD.md`, `docs/TECHNICAL_ARCHITECTURE.md`, and the relevant feature specification. The roadmap and approved visual direction define scope. Factual content is governed by `docs/CONTENT_SPEC.md`.

## Boundaries

- Work only on the requested task; do not scaffold unrelated features, change the design, migrate frameworks, or install unneeded dependencies.
- Maintain strict TypeScript, semantic HTML, accessible native controls, clear module boundaries, and small components.
- Separate portfolio data from UI and the 3D scene. Keep recruiter content readable without WebGL.
- Preserve approved copy exactly. Never invent credentials, photos, measurements, or project outcomes.
- Preserve privacy, licensing notices, and third-party attribution. Do not place private reference materials in this repository.
- Do not modify CI, branch strategy, documentation, or lockfiles outside task scope without explaining the reason.
- No automatic commits, pushes, PR merges, or deployments unless explicitly requested.

## Learning-first implementation

For feature work, prefer explanations, hints, and small examples before complete solutions when requested by the developer. Engineering setup can be assisted, but the developer reviews and understands changes. Report only checks actually executed, their results, and remaining limitations.
