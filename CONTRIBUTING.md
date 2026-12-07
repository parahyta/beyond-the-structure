# Contributing to Beyond The Structure

This guide covers maintenance by the portfolio owner and authorized collaborators, including changes to content, styling, functionality, and documentation. The objective is to keep the production portfolio stable while allowing independent local development and reviewed updates.

For installation from a new computer, read [README.md](README.md) first. For scope and design decisions, consult [the roadmap](docs/ROADMAP.md), [the PRD](docs/PRD.md), and [the engineering guidance](AGENTS.md).

## 1. Repository access and local identity

The repository is public and can be cloned for local use. Write access to the original repository is separate from public read access.

If the portfolio owner will contribute directly, the repository maintainer must invite their own GitHub account as a collaborator. On GitHub, open repository Settings, locate Collaborators under access management, add the intended account, and have the recipient accept the invitation. See [GitHub's collaborator invitation guide](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository).

Collaborator access does not automatically transfer ownership, billing, Vercel project access, domain control, or permission to bypass branch rules. If ownership or hosting is to be transferred, agree on that separately. Do not share account passwords, personal access tokens, or SSH private keys.

After cloning, configure the identity used for commits in this repository. Replace the example values with your own name and GitHub-linked or GitHub-provided private email address:

```bash
git config user.name "Your Name"
git config user.email "your-commit-email@example.com"
git config --get user.name
git config --get user.email
```

These commands configure commit metadata, not authentication. To push over HTTPS, use a supported GitHub sign-in method, such as Git Credential Manager, browser authentication through GitHub CLI (`gh auth login`, if installed), or an appropriately scoped personal access token stored securely. GitHub account passwords are not accepted for Git HTTPS authentication. See [GitHub authentication](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/about-authentication-to-github).

If you do not have write access, coordinate with the maintainer. An authorized fork and pull request may be an alternative, but follow the project's usage rights and privacy policy; the public repository is not licensed for unrestricted reuse.

## 2. Branching strategy

| Branch               | Purpose                                                    |
| -------------------- | ---------------------------------------------------------- |
| `main`               | Stable, release-ready source; production deployment branch |
| `dev`                | Integration branch for reviewed changes before release     |
| `feat/<short-name>`  | New features or significant improvements                   |
| `fix/<short-name>`   | Bug fixes                                                  |
| `style/<short-name>` | UI or styling refinements                                  |
| `docs/<short-name>`  | Documentation changes                                      |
| `chore/<short-name>` | Tooling or maintenance changes                             |

The standard workflow is:

```text
working branch -> pull request -> dev -> release pull request -> main
```

Use small, focused working branches based on `dev`. Both integration and release updates should go through pull requests; `dev` is explicitly protected by the repository rules. Do not disable protection, force-push protected branches, or push directly to `main` or `dev` to bypass CI. Follow any additional review or approval requirements displayed by GitHub.

Keep the production branch stable while V2 is developed. A new release is an intentional merge into `main`, not every local code edit.

## 3. Start a change

The following example creates a branch for updating portfolio content. Commands assume the repository is already cloned and Node.js/npm are installed.

First, check the working tree. If you have unfinished edits, finish or safely preserve them before switching branches. Do not discard them just to make the status clean.

```bash
git status
git fetch origin
git switch dev
git pull --ff-only origin dev
git switch -c feat/update-portfolio-content
npm ci
npm run dev
```

Open the local URL printed in the terminal. Make the requested change, save the files, and inspect the result. For factual changes, start in `src/content/`. For styling changes, prefer the corresponding CSS file and shared design tokens. For documentation-only changes, starting a dev server is optional.

If a `git pull --ff-only` command fails, inspect the divergence instead of forcing an update. If the branch name already exists, switch to the existing branch or choose a new descriptive name.

## 4. Engineering conventions

- Use strict TypeScript and existing content types. Avoid `any` or disabling type checks as a shortcut.
- Keep content, UI components, hooks, and procedural geometry separated.
- Use small, readable React components and semantic HTML with accessible labels, visible keyboard focus, and native controls where possible.
- Prefer the existing CSS tokens, local fonts, spacing, breakpoints, and studio styles; do not redesign unrelated sections.
- Preserve the 3D fallback, reduced-motion support, manual camera controls, native scroll gestures, and conceptual model disclaimer.
- Preserve stable content IDs and anchor navigation. Review chapter mapping and tests if section identifiers change.
- Do not install additional dependencies, update the lockfile, alter CI, or change runtime versions without a concrete reason and a scoped review.
- Keep required third-party notices and attributions. Do not add unlicensed code or media.

For a runtime or dependency change, update the appropriate configuration (`package.json`, `package-lock.json`, `.nvmrc`, and any affected deployment settings) deliberately. Test a clean `npm ci` install. Do not change unrelated package versions as part of a content update.

## 5. Quality gates and manual testing

Run the following commands from the repository root before opening or updating a pull request. Run each command successfully before proceeding to the next.

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test:ci
npm run build
```

These are the existing CI gates in `.github/workflows/ci.yml`. The `Quality Checks` job runs on Ubuntu with Node.js selected from `.nvmrc`. ESLint fails on warnings as well as errors. Do not skip a failing check or change the workflow merely to make a pull request mergeable.

To format a specific changed file, use the project's installed Prettier, for example:

```bash
npx prettier --write src/content/experience.ts
npm run format:check
```

Use `npm run format` only when formatting the entire project is intended. Inspect any formatting changes before committing. Do not add unrelated changes to the pull request.

Add or update automated tests when changing behavior, data assumptions, or regression-sensitive code. Documentation-only or small visual changes do not automatically require new test files; existing gates should still pass. Mocked scene tests validate state and controls, not WebGL rendering.

### Manual checklist for UI and 3D changes

- [ ] Correct and approved content is displayed; links, images, and anchors work.
- [ ] Desktop, tablet, and mobile layouts remain readable without horizontal overflow or clipped controls.
- [ ] Sticky studio, compact/expanded/minimized mobile states, and normal page scrolling behave correctly.
- [ ] Story stages change in both scroll directions and manual exploration can be exited or returned to Follow Story.
- [ ] Exterior/Structure, orbit, zoom, reset, and keyboard controls remain usable.
- [ ] Reduced-motion behavior, keyboard focus, and 3D fallback remain functional.
- [ ] No new critical browser console errors or obvious performance regressions.
- [ ] Production build is tested using `npm run build` followed by `npm run preview`.

Select the checks relevant to the actual change, and report what was performed. Do not label an untested device or browser as verified. See [the QA checklist](docs/QA_CHECKLIST.md) for additional release criteria.

## 6. Review and commit

Review the working tree before staging:

```bash
git status
git diff
```

Stage only the files related to the task. For an experience update, for example:

```bash
git add src/content/experience.ts
git diff --cached --check
git diff --cached
git commit -m "content: update professional experience"
git status
```

If the change includes other files (for example, a test or an approved photograph), stage them explicitly as well. Avoid `git add .` if the working tree includes unrelated or private files.

### Commit messages

Use concise Conventional Commit-style messages that accurately describe the change.

| Prefix     | Examples                                             |
| ---------- | ---------------------------------------------------- |
| `feat`     | `feat: add gallery lightbox`                         |
| `fix`      | `fix: preserve normal scroll during model preview`   |
| `style`    | `style: refine copper interaction accents`           |
| `content`  | `content: update professional experience`            |
| `docs`     | `docs: expand client setup and maintenance guide`    |
| `test`     | `test: cover chapter synchronization`                |
| `refactor` | `refactor: simplify structural geometry composition` |
| `chore`    | `chore: update development tooling`                  |

Use an imperative subject and keep unrelated work in separate commits. Include a roadmap task ID in the PR description when relevant. A Git commit is a local checkpoint; it does not publish the website.

## 7. Push and open a pull request

Push your working branch (substitute your own branch name if different):

```bash
git push -u origin feat/update-portfolio-content
```

On GitHub:

1. Open the repository's Pull requests page and create a new pull request.
2. Set the base branch to `dev` and the compare branch to your working branch.
3. Review the commits and changed files. Verify the branch direction before submitting.
4. Add a clear title and describe the change, actual checks, screenshots for visual changes, and known limitations.
5. Wait for CI and any required reviews. Resolve conflicts or failing checks on the working branch, not by editing protected branch rules.
6. Merge with **Create a merge commit** when available and permitted by the repository rules. Preserve the existing development history rather than changing the merge strategy without agreement.

### Pull request description template

```markdown
## Summary

Describe the objective and the changes made.

## Verification

- [ ] Formatting
- [ ] Lint
- [ ] Type-check
- [ ] Tests
- [ ] Production build
- [ ] Relevant manual testing

## Screenshots (if applicable)

Attach desktop/mobile evidence for visual changes.

## Known limitations

List untested cases, outstanding issues, or follow-up work.
```

Only check items you have actually completed. A passing build does not by itself confirm correct content, accessibility, or visual quality.

After the pull request is merged, return to `dev` and synchronize your local copy:

```bash
git switch dev
git pull --ff-only origin dev
```

If desired, delete the local working branch after verifying its commits are merged:

```bash
git branch -d feat/update-portfolio-content
```

Use a new branch for the next task. Do not continue adding changes to a merged feature branch by default.

## 8. Branch protection and synchronization

### Pull request is out of date with its base branch

If GitHub reports that a PR is out of date, the base branch has changes that are not included in the PR's history. Use GitHub's Update branch option with a merge commit if available and permitted, then recheck CI and resolve any conflicts.

Alternatively, for an ordinary working branch targeting `dev`, update that working branch locally:

```bash
git switch feat/update-portfolio-content
git fetch origin
git merge origin/dev
git push origin feat/update-portfolio-content
```

Do not run these commands on a protected integration or production branch to bypass rules. If Git reports merge conflicts, inspect the affected files and resolve them deliberately before committing. To abandon an in-progress merge, use `git merge --abort` only while a merge is actually in progress.

### `GH013: Changes must be made through a pull request`

This rejection means the remote protected branch has not accepted your push. It does not automatically delete your local commits.

If your local `dev` is ahead because you merged `main` locally (or accidentally committed work on `dev`), first inspect its state:

```bash
git status
git fetch origin
git log --oneline origin/dev..HEAD
```

With a clean working tree and the intended commits checked out, preserve them in a separate branch:

```bash
git switch -c chore/sync-main-to-dev
git push -u origin chore/sync-main-to-dev
```

Open a PR from `chore/sync-main-to-dev` to `dev`, review its full diff and commit list, and merge only after the required checks pass. A documentation branch that intentionally contains the same synchronization commit may serve the same purpose; avoid creating duplicate PRs. If there are no file changes and GitHub cannot open a useful PR, leave the protected branch alone and coordinate the next integration with the maintainer rather than creating artificial commits.

Once the PR is merged, fetch and synchronize local `dev` with `git pull --ff-only origin dev` if possible. If local history has diverged, retain the working branch as a backup and inspect both histories with `git log --oneline --left-right origin/dev...dev`. Ask the maintainer to help reconcile the branch; do not blindly use a hard reset, rebase published history, or force push.

Reference: [GitHub protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches).

## 9. Release workflow

Production changes should be deliberate and reviewed by the portfolio owner or maintainer. A merged PR to `dev` is an integration milestone, not the final production release.

1. Confirm the intended changes are integrated into `dev`, local and remote CI are green, and publication permissions are clear.
2. Review the diff from `main` to `dev`. Open a release PR with base `main` and compare `dev`.
3. Include release scope, actual QA evidence, and any known limitations. Merge after required checks and reviews pass.
4. Open the existing Vercel project and verify the new Production deployment corresponds to the intended `main` commit. Smoke-test the live website.
5. Record the deployment URL and release notes in the agreed project documentation. Keep the previous stable release available as a recovery point.

Use version tags for approved release checkpoints. The MVP release is designated v1.0.0; inspect existing tags before creating another. For a future approved release, create an annotated tag pointing to the verified release commit on `main`. For example, after the final V2 release has actually been approved and deployed:

```bash
git switch main
git pull --ff-only origin main
git tag --list
git log -1 --oneline
git tag -a v2.0.0 -m "Beyond The Structure v2.0"
git push origin v2.0.0
```

The `v2.0.0` commands are an example for the future release, not part of routine setup. Confirm the tag does not already exist and the checked-out commit is the intended deployed release. Do not move, delete, or reuse an existing published tag to include later documentation edits. The `package.json` version and Git release tag are separate; synchronize them deliberately in an approved release change if the project adopts that convention.

After a release, keep integration aligned with production using an allowed PR-based synchronization when necessary. Never directly push to protected `dev` after merging `main` locally.

If a release introduces a regression, use the existing Vercel deployment history to recover a known-good deployment if authorized, then correct the Git source through a reviewed fix or revert PR so production and source history agree. Do not force-push `main` to roll back a release.

## 10. Privacy, licensing, and content integrity

The repository and deployed site are public. A file removed from the current tree may still exist in Git history or previously generated deployments.

- Obtain the portfolio owner's approval before publishing personal contact details, certificate identifiers, professional claims, CV files, or real photographs.
- Keep the approved record accurate. Do not invent professional experience, credentials, client names, measurements, or outcomes.
- Never commit API tokens, account credentials, `.env` files containing secrets, private CV originals, unapproved photos, reference archives, or client correspondence.
- Review staged filenames and diffs before committing. Do not upload private material to preview branches; they are not automatically confidential.
- Optimize approved images, review their captions and metadata, and preserve relevant asset permissions and third-party license notices.
- If a credential is accidentally published, revoke or rotate it immediately and coordinate removal from history and deployment caches as appropriate. Simply deleting the file in a later commit is insufficient.

The project has no selected open-source license. Public visibility does not grant unrestricted rights to reuse the code or the owner's content.

## 11. Handover checklist

The maintainer and portfolio owner should complete this checklist together before independent maintenance begins.

- [ ] Git, the pinned Node.js version, npm, and a code editor are installed on the owner's computer.
- [ ] The owner can clone the repository, run `npm ci`, start the app, and preview a production build.
- [ ] The owner understands `main`, `dev`, working branches, and protected-branch rules.
- [ ] The owner's GitHub account has accepted the intended collaborator access, if direct contribution is required.
- [ ] Git commit identity and authentication are configured on the owner's own computer without sharing credentials.
- [ ] The owner can locate and update content modules, replace approved photos, and adjust styles using the README.
- [ ] The owner can run all quality gates, make a focused commit, push a working branch, and open a PR to `dev`.
- [ ] The owner knows the existing production URL and who controls repository administration, Vercel hosting, and the domain (if any).
- [ ] Necessary hosting access or an explicitly agreed ownership transfer has been arranged; no shared passwords or duplicate production projects are required.
- [ ] MVP limitations and V2 feedback are documented separately from the stable release.

Record access arrangements privately rather than publishing usernames beyond the public repository, credentials, billing details, or private handover notes in this file.
