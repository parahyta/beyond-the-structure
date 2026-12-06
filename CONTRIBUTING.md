# Development workflow

## Branches

- `main`: stable, release-ready code; production deployment when configured.
- `dev`: integration branch; staging/preview deployment when configured.
- `feat/<short-name>`, `fix/<short-name>`, `chore/<short-name>`, `docs/<short-name>`: small changes from `dev`.

The initial documentation commit may establish `main` before `dev` is created. After initialization, open PRs to `dev`; release through a PR from `dev` to `main`. Keep changes small and preserve real development history.

## Commits

Use Conventional Commits with clear, truthful messages, e.g. `docs: establish product and engineering requirements`, `feat: add chapter navigation`, `fix: preserve mobile scroll gestures`. Associate a roadmap task ID in the PR description where relevant.

## Pull requests

Describe the task, scope, actual changes, verification performed, screenshots for visual changes, and outstanding risks. Do not claim unperformed checks. Review the diff and resolve failing checks before merging. Record meaningful architectural decisions in the docs.

## Quality checks (planned commands)

`npm ci`, `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run test:ci`, `npm run build`. These become runnable after ENG-002/003; no scripts are present in the documentation-only baseline.

## Privacy and rights

Never commit unapproved CVs, contact details, certificate identifiers, private photographs, credentials, original reference archives, or client correspondence. Review staged files and public diffs. Preserve required third-party notices and verify reuse permissions.
