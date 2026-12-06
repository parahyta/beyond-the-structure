# Motion specification

## Scene contract

A single persistent conceptual five-storey model with procedural foundation/soil, frame, slab assemblies and facade; no external 3D model. Use orthographic architectural framing, instanced repeated geometry, material differentiation and restrained technical annotation. Preserve the source appearance, independently moving parts and all approved UI states. Display the conceptual/non-scale disclaimer, including in accessible mobile controls or nearby text.

| Chapter | Default behavior |
| --- | --- |
| Hero | Exterior and axonometric envelope |
| Summary | Reveal frame / load-path theme |
| Education | Structure, ground/foundation focus |
| Experience | Structure, assembly focus and active marker |
| Achievements | Exterior / envelope reassembly |
| Certifications | Connection and frame annotation; confirm exact default from chapter mapping |
| Skills | Structure and plan/grid overlay |
| Gallery / Contact | Release sticky narrative; full-width readable content |

Use pure chapter-to-camera/assembly mapping; preserve numeric targets from approved source during implementation rather than invent new framing. Active chapter follows scrolling in both directions. Verify the active experience marker updates both forward and backward, including after direct anchor navigation. Manual mode override belongs to the active chapter; chapter change restores its default. Orbit/zoom/reset and part selection should be usable and not fight automatic camera movement.

## Responsive states

Desktop: sticky studio next to narrative. Mobile: compact by default; Expand makes a larger interactive scene, Compact restores reading-friendly size, Hide collapses to a thin bar, Show restores compact (Restore may expand). Maintain model state and avoid remounts. Release before Gallery. Scrolling over the canvas must not trap the visitor; verify on real touch devices and landscape. Keep anchor navigation visible and focusable. Provide an equivalent non-3D reading path.

## Accessibility and performance

Reduced-motion preference and manual motion reduction should skip continuous or elaborate transitions. Do not animate essential content into an inaccessible state. Handle missing WebGL, loading and rendering errors. No animation should block reading. Check model framing in all modes and sizes. Hidden state should reduce GPU work while preserving state if feasible. Verify behavior rather than inferring it from screenshots.
