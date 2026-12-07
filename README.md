# Beyond The Structure

An interactive civil engineering portfolio for M. Afnan Galih Wirawan, combining recruiter-focused professional content with a procedural architectural model and scroll-driven storytelling.

**Status:** MVP v1.0 has been released to production. Further development and owner feedback are planned for V2.

[Repository](https://github.com/parahyta/beyond-the-structure) | [Contribution guide](CONTRIBUTING.md) | [Project roadmap](docs/ROADMAP.md)

## Overview

Beyond The Structure presents professional qualifications in Structural and Geotechnical Engineering through an editorial portfolio and an optional interactive 3D building. The visual direction combines Monochrome Brutalism, a dark architectural studio, and copper accents.

The application includes:

- Professional summary, education, experience, achievements, certifications, languages, and technical skills.
- A procedural three-storey building with exterior and structural views.
- Chapter-driven assembly of foundations, frames, slabs, and facade components, with contextual structural highlights.
- Follow Story mode, manual orbit, zoom, reset, and keyboard controls.
- Responsive layouts, a professional photography gallery, and a contact section.
- Reduced-motion support and fallback content when the 3D preview is unavailable.

The model is a conceptual illustration, not a real project model, construction simulation, structural analysis, or engineering calculation. Professional content remains readable without interacting with the model.

## Technology stack

The versions below are taken from the MVP's `package.json` and `.nvmrc`. Use those files and `package-lock.json` as the source of truth for the checkout you are working on.

| Area              | Technology                                      | Version                     |
| ----------------- | ----------------------------------------------- | --------------------------- |
| Runtime           | Node.js                                         | 24.19.0 LTS                 |
| Package manager   | npm                                             | Bundled with Node.js        |
| UI                | React / React DOM                               | 19.3.1                      |
| Build tooling     | Vite                                            | 8.4.1                       |
| Language          | TypeScript                                      | 6.0.3                       |
| Styling           | Tailwind CSS / custom CSS                       | 4.3.5 / project styles      |
| 3D rendering      | Three.js                                        | 0.187.0                     |
| React integration | React Three Fiber                               | 9.8.2                       |
| 3D helpers        | Drei                                            | 10.7.9                      |
| Local fonts       | Fontsource: Inter, Space Grotesk, IBM Plex Mono | 5.3.0                       |
| Tests             | Vitest / React Testing Library                  | 5.1.2 / 16.3.3              |
| Code quality      | ESLint / Prettier                               | 10.16.0 / 3.10.2            |
| CI                | GitHub Actions                                  | Repository workflow         |
| Hosting           | Vercel                                          | Git-based static deployment |

The application is frontend-only. There is no backend service, database, CMS, or user authentication to configure for the MVP. Content is maintained in source files rather than an admin dashboard. Node.js is needed to develop and build the application, not to run a separate production API server.

## Getting started from a new computer

These instructions cover macOS and Windows. Run project commands in a terminal from the repository root (the directory containing `package.json`). Do not type the shell prompt shown by your terminal.

### 1. Install the development tools

| Tool            | Required for                              | Download                                                                   |
| --------------- | ----------------------------------------- | -------------------------------------------------------------------------- |
| Git             | Clone, version control, and pull requests | [Git downloads](https://git-scm.com/downloads/)                            |
| Node.js 24.19.0 | Local development and builds              | [Node.js 24.19.0 LTS release](https://nodejs.org/en/blog/release/v24.19.0) |
| npm             | Install dependencies and run scripts      | Included with Node.js                                                      |
| Code editor     | Edit source files                         | [Visual Studio Code](https://code.visualstudio.com/) (recommended)         |
| Modern browser  | Local preview and WebGL testing           | Chrome, Edge, Firefox, or Safari                                           |

#### macOS

1. Open Terminal. Run `git --version`. If Git is not installed, run `xcode-select --install` and complete the installation. See [Git installation for macOS](https://git-scm.com/install/mac).
2. Install Node.js 24.19.0 from its official release page. Choose the macOS installer (`.pkg`), or use a Node version manager if you already have one. Reopen Terminal after installing.
3. Install VS Code by downloading it and moving the application to Applications. Open the repository using File > Open Folder.

If you already use [nvm](https://github.com/nvm-sh/nvm), you can use these commands instead of the Node installer:

```bash
nvm install 24.19.0
nvm use 24.19.0
```

Once the repository is cloned, `nvm install` and `nvm use` from its root also read the pinned version from `.nvmrc`.

#### Windows

1. Install [Git for Windows](https://git-scm.com/downloads/win). Select the installer for your CPU architecture and follow the setup wizard. The installer provides Git Bash.
2. Install Node.js 24.19.0 from the official release page using the Windows `.msi` installer for your architecture (usually x64; use ARM64 on supported ARM devices). Keep npm enabled in the installer.
3. Install VS Code. Open Git Bash, Command Prompt, or a new terminal in VS Code after the installation.

The Unix `nvm` tool is not a native Windows version manager. If you already use a Windows-specific Node version manager, select the version in `.nvmrc` using its own commands instead. Avoid mixing multiple installations of Node.js in your PATH.

#### Verify the installation

Run these commands on either operating system:

```bash
git --version
node --version
npm --version
```

The Node.js output should be `v24.19.0` for the exact MVP environment. The npm version should also be printed. A separate global installation of Vite, TypeScript, React, or Three.js is not required. Project dependencies are installed locally in the next steps.

For other installation options, see the [official npm setup guide](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm/).

### 2. Clone the repository

Choose a folder where you keep development projects. In its terminal, run:

```bash
git clone https://github.com/parahyta/beyond-the-structure.git
cd beyond-the-structure
git remote -v
git status
```

Cloning copies the source and Git history to your computer. It does not change the deployed website. You do not need write access to clone this public repository. A GitHub account with appropriate access is required to push changes to the original repository.

If the repository is already cloned, do not clone it again. Open the existing folder and use the synchronization workflow in [CONTRIBUTING.md](CONTRIBUTING.md).

### 3. Choose the branch

To run the released website, check out the production branch:

```bash
git switch main
git pull --ff-only origin main
```

For development, work from `dev`. Before editing, create a separate working branch as described in [CONTRIBUTING.md](CONTRIBUTING.md). Do not commit changes directly to `main` or `dev`.

### 4. Install project dependencies

```bash
npm ci
```

`npm ci` installs the versions resolved in `package-lock.json`, matching the clean-install approach used by CI. It requires an internet connection for packages that are not already cached. It creates the local `node_modules/` directory, which must not be committed.

The standard MVP setup does not require an `.env` file, database connection, or API key. Do not create or publish credentials unnecessarily. Do not use `npm install --force`, `--legacy-peer-deps`, or `npm audit fix --force` simply to bypass installation errors.

### 5. Run the local development server

```bash
npm run dev
```

Open the Local URL printed in the terminal, normally <http://localhost:5173>. If that port is in use, Vite may choose a different port. Keep the terminal running while you edit. Most source changes appear in the browser automatically through hot module replacement.

Stop the server with `Ctrl+C`. Start it again using the same command. Open another terminal in the project folder for Git commands or tests.

Optional: test from another device connected to the same trusted local network.

```bash
npm run dev -- --host 0.0.0.0
```

Open the Network URL printed by Vite on the other device. A local firewall may need to allow the connection. Do not expose the development server to the public internet. Use the normal `npm run dev` command for routine local work.

### 6. Verify the production build

```bash
npm run build
npm run preview
```

Open the URL printed by the preview command, normally <http://localhost:4173>. This serves the built application in `dist/` so you can check production behavior locally. It is a local preview, not a deployment. Stop it with `Ctrl+C` when finished.

## Available scripts

| Command                | Purpose                                               |
| ---------------------- | ----------------------------------------------------- |
| `npm ci`               | Install the locked dependency tree for a clean setup  |
| `npm run dev`          | Start the Vite development server                     |
| `npm run build`        | Type-check and generate a production build in `dist/` |
| `npm run preview`      | Serve the production build locally                    |
| `npm run lint`         | Run ESLint; warnings also fail the check              |
| `npm run typecheck`    | Run TypeScript checks without emitting files          |
| `npm run format`       | Apply Prettier formatting across the project          |
| `npm run format:check` | Check formatting without writing changes              |
| `npm run test`         | Start Vitest in its interactive test/watch mode       |
| `npm run test:ci`      | Run the automated test suite once                     |

For routine development, format only changed files when possible to keep diffs small. See [CONTRIBUTING.md](CONTRIBUTING.md) for the complete pre-merge checks.

## Project structure

```text
beyond-the-structure/
├── .github/workflows/ci.yml    # Automated quality checks
├── docs/                       # Product and engineering specifications
├── public/                     # Public static files and third-party notices
├── src/
│   ├── app/                    # Main application composition and tests
│   ├── assets/                 # Imported images and other local assets
│   ├── components/layout/      # Navigation, page layout, sticky model studio
│   ├── content/                # Typed professional content and section metadata
│   ├── features/
│   │   ├── contact/            # Contact section and styles
│   │   ├── gallery/            # Professional gallery and styles
│   │   ├── hero/               # Introduction and portrait
│   │   └── professional/       # Education, experience, skills, and credentials
│   ├── hooks/                  # Active chapter tracking and content reveal
│   ├── scenes/structural-model/
│   │   ├── camera/             # Chapter resolver/presets and zoom utility
│   │   ├── geometry/           # Procedural building and assembly stages
│   │   ├── materials/          # Procedural material textures
│   │   ├── ScenePreview.tsx    # Story/manual state and accessible controls
│   │   ├── StructuralScene.tsx # Canvas, lighting, camera, and model integration
│   │   └── scene.css           # Studio preview and control styles
│   ├── styles/                 # Global CSS, design tokens, and fonts
│   ├── tests/                  # Shared test setup
│   └── main.tsx                # React entry point
├── .nvmrc                      # Pinned local and CI Node.js version
├── package.json                # Scripts, dependencies, and runtime range
├── package-lock.json           # Locked dependency resolution
├── vite.config.ts              # Build configuration and @/ alias
├── vitest.config.ts            # Test configuration
├── tsconfig.json               # TypeScript configuration
├── README.md
├── CONTRIBUTING.md
└── AGENTS.md                   # Engineering guidance
```

Imports beginning with `@/` refer to the `src/` directory. The site is a single-page portfolio with anchor-based navigation; a separate routing library is not required for the current implementation.

## Editing the portfolio content

Start with the data modules in `src/content/`. Use the existing exports, types, and field names rather than creating a new parallel content structure.

| What to change                                       | File                                                             |
| ---------------------------------------------------- | ---------------------------------------------------------------- |
| Name, professional identity, and profile information | [`src/content/profile.ts`](src/content/profile.ts)               |
| Professional summary                                 | [`src/content/summary.ts`](src/content/summary.ts)               |
| Education                                            | [`src/content/education.ts`](src/content/education.ts)           |
| Employment, internships, and project experience      | [`src/content/experience.ts`](src/content/experience.ts)         |
| Awards, achievements, and associated links           | [`src/content/achievements.ts`](src/content/achievements.ts)     |
| Certifications                                       | [`src/content/certifications.ts`](src/content/certifications.ts) |
| Languages and technical skills                       | [`src/content/skills.ts`](src/content/skills.ts)                 |
| Contact information and CV download configuration    | [`src/content/contact.ts`](src/content/contact.ts)               |
| Gallery discovery and metadata                       | [`src/content/gallery.ts`](src/content/gallery.ts)               |
| Section order, labels, and IDs                       | [`src/content/sections.ts`](src/content/sections.ts)             |
| Shared content data types                            | [`src/content/types.ts`](src/content/types.ts)                   |

### Example workflow: update an experience

1. Create a working branch from `dev`.
2. Open `src/content/experience.ts` in your editor.
3. Locate the existing entry and edit the relevant values, keeping its existing field names and stable ID. For a new entry, follow the structure of the existing entries and assign a unique ID.
4. Verify the information against the portfolio owner's approved record. Preserve accurate dates, names, roles, and descriptions. Do not invent qualifications, numbers, or project outcomes.
5. Save and inspect the Experience section locally. Check the navigation, timeline, and scroll-driven model.
6. Run the type checker and automated tests. If a test intentionally depends on the old approved content, update the expectation only after verifying that the new content is authorized and correct.
7. Follow the contribution workflow to submit the change.

Most factual edits should not require changing the React components. To change how a section is displayed, edit the corresponding component under `src/features/` and its stylesheet.

Keep section and experience IDs stable unless a coordinated change is intended. Anchor navigation, chapter tracking, and storytelling depend on section IDs. If a section is added or renamed, review `sections.ts`, `App.tsx`, `useChapter.ts`, the chapter resolver, `assemblyStages.ts`, and the associated tests together.

### Contact details and CV download

The contact configuration is maintained in `src/content/contact.ts`; rendering is handled by `src/features/contact/ContactSection.tsx`. Follow its existing data types and optional-value behavior. Leave unapproved or unavailable values unset. Only link to a CV that the owner has explicitly approved for public access, and test any new link before release.

Never put the private reference CV, unapproved certificate identifiers, or confidential contact information into the repository. A public-facing file under `public/` is downloadable by visitors, even if the UI does not link to it.

## Managing photographs and assets

The existing portrait and gallery are local assets bundled with the application. Before editing, inspect the existing imports, files, and gallery configuration in your checkout.

### Replace the portrait

- The MVP portrait is stored at `src/assets/profile/portrait.jpeg` and displayed by the Hero component.
- Replace it with an owner-approved image using the same path and format, or update its import if the filename or format changes.
- Verify cropping and image quality at desktop and mobile sizes. Avoid publishing unnecessary image metadata.

### Add or replace gallery photographs

- The existing professional-work images are under `src/assets/gallery/professional-work/`.
- `src/content/gallery.ts` uses Vite's asset discovery to assemble gallery content. Follow its current directory, extension, and naming conventions, and inspect the generated captions and labels after adding a file.
- Optimize large originals before committing. Keep full-resolution originals and private reference photographs outside the public repository.
- Use only approved photographs and captions; remove private location metadata or other identifying details that are not intended for publication.
- Review the local gallery and production preview after adding, renaming, or removing an image. File paths and filename capitalization must match exactly; CI runs on Linux, where casing matters.

Do not put private files in `src/assets/` or `public/`. Public repository history and deployment outputs can expose them.

## Changing the visual design

The visual system is deliberately neutral with selective copper accents. Preserve the existing light editorial column and dark model studio unless a redesign is approved.

| File                                         | Responsibility                                                          |
| -------------------------------------------- | ----------------------------------------------------------------------- |
| `src/styles/tokens.css`                      | Colors, theme tokens, studio-scoped overrides, and shared design values |
| `src/styles/globals.css`                     | Base styles, focus states, and reduced-motion rules                     |
| `src/styles/fonts.css`                       | Local font configuration                                                |
| `src/components/layout/navigation.css`       | Header, wordmark, and navigation                                        |
| `src/components/layout/layout.css`           | Page layout, section spacing, sticky studio, and responsive breakpoints |
| `src/features/hero/hero.css`                 | Hero typography, buttons, portrait, and scroll cue                      |
| `src/features/professional/professional.css` | Professional section labels and timeline styles                         |
| `src/features/professional/skills.css`       | Language and skill layouts                                              |
| `src/features/gallery/gallery.css`           | Gallery presentation                                                    |
| `src/features/contact/contact.css`           | Contact and footer presentation                                         |
| `src/scenes/structural-model/scene.css`      | 3D preview and interaction controls                                     |

The original copper accent is `#8B5E3C`, with a warmer `#D99B60` accent introduced for dark UI. Prefer existing CSS variables to repeated literal color values. Maintain contrast, keyboard focus visibility, native scrolling, and the existing responsive studio states. The 3D material palette is separate from the interface tokens and is defined in the scene and geometry code.

## Understanding the 3D architecture

The model is generated in code. There is no external 3D modeling application or model export required for the MVP.

| File or directory                                          | Responsibility                                                                          |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `src/hooks/useChapter.ts`                                  | Identify the active content chapter and experience while scrolling                      |
| `src/hooks/useContentReveal.ts`                            | Bidirectional editorial content reveal                                                  |
| `src/scenes/structural-model/ScenePreview.tsx`             | Convert chapter state into the current assembly stage and focus; expose manual controls |
| `src/scenes/structural-model/StructuralScene.tsx`          | Render the lazy-loaded WebGL canvas, studio lights, framing, orbit and camera commands  |
| `src/scenes/structural-model/camera/chapterPresets.ts`     | Chapter IDs and resolver; earlier camera presets retained as reference/configuration    |
| `src/scenes/structural-model/camera/zoomCamera.ts`         | Imperative orthographic camera zoom helper                                              |
| `src/scenes/structural-model/geometry/assemblyStages.ts`   | Map chapters to assembly stages and structural accents                                  |
| `src/scenes/structural-model/geometry/Building.tsx`        | Building composition, dimensions, material colors, and stage visibility                 |
| `src/scenes/structural-model/geometry/AssemblyPart.tsx`    | Animated appearance and disappearance of model parts                                    |
| `src/scenes/structural-model/geometry/Frame.tsx`           | Columns, beams, and structural core                                                     |
| `src/scenes/structural-model/geometry/Facade.tsx`          | Glazing and facade framing                                                              |
| `src/scenes/structural-model/geometry/Foundation.tsx`      | Conceptual foundation components                                                        |
| `src/scenes/structural-model/geometry/Block.tsx`           | Reusable box geometry and material application                                          |
| `src/scenes/structural-model/materials/concreteTexture.ts` | Shared procedural concrete texture                                                      |

The MVP narrative is driven by geometry assembly rather than automatic camera rotation. The active chapter changes visible structural components and highlights. Manual Explore 3D and camera tools pause story following; Follow Story restores the chapter-driven model state. Do not reintroduce competing automatic camera motion without revisiting the interaction design.

To refine the building, change the corresponding geometry component and test all assembly stages in both scroll directions. Preserve the fallback, reduced-motion behavior, camera control utilities, and demand-based rendering. The geometry is conceptual and must not be presented as an engineered design or verified representation of the owner's actual projects.

## Testing and continuous integration

Automated tests cover the application, typed content, navigation, content reveals, camera-control state, and chapter-driven story state. The MVP's 3D tests use mocked scene components to verify UI and state behavior; they do not prove visual rendering quality or GPU compatibility.

Before opening a pull request, run the same quality gates used by `.github/workflows/ci.yml`:

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test:ci
npm run build
```

Stop and fix any failing command before continuing. GitHub Actions runs the checks on pushes and pull requests targeting `main` or `dev`, using the Node.js version from `.nvmrc`.

For UI or model changes, also test the local production build, normal scrolling, manual interaction, keyboard navigation, reduced motion, and representative desktop, tablet, and mobile sizes. See [QA checklist](docs/QA_CHECKLIST.md). The test suite evolves with the application, so CI output is the source of truth for the current passing count.

## Deployment

The MVP is hosted on Vercel using the GitHub repository. The intended workflow is to merge approved changes into `dev`, then release them through a pull request from `dev` to `main`.

### Existing deployment

1. Open the repository's connected project in the [Vercel dashboard](https://vercel.com/dashboard). You must have the appropriate project access.
2. Verify the latest production deployment corresponds to the intended commit on `main`.
3. Inspect its status and build logs. A Ready status indicates that the build/deployment succeeded; still open the production URL and perform a smoke test.

Vercel can automatically deploy a new production build when the connected production branch is updated. Feature and integration branches may have preview deployments, depending on the project configuration. Preview URLs are not inherently private.

### Configure a new deployment if needed

Only create a separate Vercel project when that is intentional (for example, an approved ownership handover). Otherwise keep using the existing production project and domain.

| Setting               | Recommended MVP configuration                                            |
| --------------------- | ------------------------------------------------------------------------ |
| Git repository        | `parahyta/beyond-the-structure` (or its authorized transferred location) |
| Framework preset      | Vite                                                                     |
| Root directory        | Repository root                                                          |
| Node.js               | 24.x; compare with `.nvmrc` and the project's engine range               |
| Install command       | `npm ci`                                                                 |
| Build command         | `npm run build`                                                          |
| Output directory      | `dist`                                                                   |
| Production branch     | `main`                                                                   |
| Environment variables | None required for the standard MVP setup                                 |

In Vercel, import the authorized Git repository, review the settings, and deploy. Verify Production branch tracking under the project's Production environment settings. These are the recommended settings based on the source configuration; the existing dashboard's exact values and current production URL should be checked with its owner. Do not migrate the live domain, project, billing, or repository without agreement.

Reference: [Vercel Git deployments](https://vercel.com/docs/git).

## Troubleshooting

| Symptom                                   | What to check                                                                                                                                                                             |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `git`, `node`, or `npm` is not recognized | Finish installing the relevant tool and open a new terminal. Check PATH and the installed version.                                                                                        |
| Node engine/version mismatch              | Match `.nvmrc` (MVP: 24.19.0) instead of blindly upgrading to the newest major release.                                                                                                   |
| PowerShell blocks `npm.ps1`               | Use Git Bash or Command Prompt, or run `npm.cmd` with the same arguments. Do not weaken machine-wide execution policy simply to run this project.                                         |
| `npm ci` fails                            | Confirm the Node version, network access, and that `package.json` and `package-lock.json` belong to the same commit. Keep the lockfile; do not bypass dependency errors with force flags. |
| Local URL does not open                   | Keep the dev or preview process running and use the URL shown in its terminal.                                                                                                            |
| Page or images are missing                | Check browser console errors, asset imports, exact file casing, and the active branch.                                                                                                    |
| 3D preview is unavailable                 | Check WebGL2 support, hardware acceleration, browser console, and GPU resources. Verify the text portfolio and fallback remain usable.                                                    |
| Camera captures page scrolling            | Exit Explore 3D mode using Done or Escape; select Follow Story to resume chapter synchronization.                                                                                         |
| Formatting fails in CI                    | Run Prettier on the changed files, inspect the diff, and run `npm run format:check` again.                                                                                                |
| Push rejected with `GH013`                | The branch is protected. Use a working branch and a pull request, as described in [CONTRIBUTING.md](CONTRIBUTING.md).                                                                     |
| Production still shows an older version   | Confirm the correct `main` commit and Production deployment in Vercel. Check build status and logs; do not create unrelated empty commits just to trigger a build.                        |

## Known limitations and roadmap

The released MVP establishes the portfolio and the core interactive experience. V2 is intended to improve the smoothness of architectural storytelling, explore an exploded view and technical hotspots, enhance gallery interactions, and incorporate the portfolio owner's feedback. These features are planned, not claims that they already exist.

The application uses procedural 3D assets and a separate scene bundle. Rendering quality, load performance, and touch behavior depend on the browser and device; further optimization can be considered based on testing. No backend or CMS is included in the MVP. Content edits are delivered through the source and Git workflow.

## Documentation

| Document                                                 | Purpose                                                                 |
| -------------------------------------------------------- | ----------------------------------------------------------------------- |
| [CONTRIBUTING.md](CONTRIBUTING.md)                       | Working branches, quality checks, pull requests, releases, and handover |
| [AGENTS.md](AGENTS.md)                                   | Engineering guidance and boundaries                                     |
| [PRD](docs/PRD.md)                                       | Product requirements and acceptance criteria                            |
| [Creative direction](docs/CREATIVE_DIRECTION.md)         | Approved visual direction                                               |
| [Design system](docs/DESIGN_SYSTEM.md)                   | Tokens and responsive layout baseline                                   |
| [Content specification](docs/CONTENT_SPEC.md)            | Content integrity and publication policy                                |
| [Technical architecture](docs/TECHNICAL_ARCHITECTURE.md) | Component boundaries and target structure                               |
| [Motion specification](docs/MOTION_SPEC.md)              | Intended model and navigation behavior                                  |
| [Roadmap](docs/ROADMAP.md)                               | Implementation milestones                                               |
| [QA checklist](docs/QA_CHECKLIST.md)                     | Verification and release gates                                          |
| [Learning log](docs/LEARNING_LOG.md)                     | Development notes and decisions                                         |

Some documents under `docs/` were established during planning. They describe requirements and historical decisions; where an implementation detail has evolved, consult the current source, package configuration, tests, and release history. Update specifications alongside approved changes when appropriate.

## Usage and rights

A public repository is not automatically open source. A project license has not yet been selected. Third-party code and assets retain their applicable licenses and notices. Portfolio content and photographs are not licensed for reuse merely because they appear on this site.

The owner may maintain their own portfolio subject to the agreed handover and access arrangements. Do not assume that a public clone grants third parties permission to redistribute the code, images, or professional content. Keep private source documents and credentials outside the repository.
