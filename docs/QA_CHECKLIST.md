# QA and release checklist

All boxes begin unchecked in the new repository. Evidence from an earlier design preview does not establish success here.

## Content and recruiter flow

- [ ] Compare all approved content to the original CV; verify counts and exact wording.
- [ ] Check unauthorized personal data and files are absent from Git and build output.
- [ ] Verify all navigation, Experience shortcut, anchor offsets and approved contact/DOI/CV links.
- [ ] Conduct recruiter screening walkthrough; qualifications easy to find without 3D.
- [ ] Owner approves public CV text and actual images.

## Visual and responsive

- [ ] Compare screenshots at 375, 390, 820, 1280 and 1440px and a narrow/landscape viewport; check visual baseline and font loading.
- [ ] Desktop side-by-side layout, mobile sticky below header, compact/expanded/hidden/restored states, release before Gallery.
- [ ] Real phone touch and scroll; no canvas gesture trap, overlap or horizontal overflow.
- [ ] Check portrait availability, all chapter transitions, three building modes, component selection, framing, camera reset and seven experience markers.
- [ ] Gallery filter, empty state, image load, lightbox previous/next/Escape and captions.

## Accessibility and performance

- [ ] Keyboard-only, headings, skip link, focus visibility/return, modal focus trap, accessible names, contrast.
- [ ] Reduced motion, WebGL disabled/failure, loading state; content still available.
- [ ] No critical runtime errors; test under slow network/device constraints; measure bundle and rendering cost; avoid unnecessary frames when hidden.

## Engineering and release

- [ ] Formatting, lint, typecheck, automated tests and build pass locally and on CI.
- [ ] Preview deployment verified; review exact staged files and dependency rights/notices.
- [ ] Release PR, review, checks and production smoke test; record version tag only after actual release.
