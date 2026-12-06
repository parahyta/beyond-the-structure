# Technical architecture

**Status:** Target design; implementation and dependency resolution pending.

## Architecture

Static client-side React + Vite, strict TypeScript and anchor navigation. Tailwind CSS v4 with custom CSS/tokens preserves layout and styling; no full-stack framework or router is required for the current one-page scope. Use Three.js, React Three Fiber and Drei for procedural geometry and controls; Lucide React for icons. Keep dependencies minimal; use animation primitives and scene state before adding any motion library. Pin compatible versions and one npm lockfile during setup. Select a supported Node LTS compatible with the chosen tools and commit `.nvmrc`.

## Target structure

```text
.github/
  workflows/ci.yml
  PULL_REQUEST_TEMPLATE.md
  ISSUE_TEMPLATE/
docs/
public/media/{portrait,gallery}/
src/
  app/App.tsx
  components/{ui,layout}/
  content/{profile,education,experience,achievements,certifications,skills,gallery,contact}.ts
  features/{hero,summary,education,experience,achievements,certifications,skills,gallery,contact}/
  scenes/structural-model/
    geometry/
    materials/
    controls/
    animations/
    annotations/
    StructuralScene.tsx
    ModelPanel.tsx
    model-story.ts
  hooks/{useChapter,useReducedMotion}.ts
  styles/{tokens,fonts,globals}.css
  types/
  utils/
  tests/
  main.tsx
index.html
package.json
package-lock.json
vite.config.ts
tsconfig.json
eslint.config.js
vitest.config.ts
.nvmrc
.prettierrc
.prettierignore
README.md
AGENTS.md
CONTRIBUTING.md
```

Create directories only as features arrive. Keep app composition, content, UI and scene concerns separate. Model story functions must be deterministic and independently testable. One lazily loaded WebGL canvas for the main narrative; fallback and error boundary isolate failure. Avoid remounting the canvas for mobile size changes. Dispose of GPU resources and pause unnecessary work while hidden/offscreen. Use typed scene inputs and stable IDs. Keep content rendered as HTML, not inside canvas.

## CI/CD target

GitHub Actions on PRs to `dev` and `main`, and pushes to those branches as appropriate. Use clean npm install from lockfile, formatting, lint, typecheck, Vitest CI run, production build. Use least privilege and avoid exposing secrets to untrusted PRs. Set branch rules/required checks after the workflow exists. Vercel preview for branches, `dev` integration preview, `main` production; configure deployment only after build succeeds. CI and deployment are not yet established. Do not mark them successful before observed results.
