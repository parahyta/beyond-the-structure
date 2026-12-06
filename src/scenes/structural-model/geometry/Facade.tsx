import { Block } from "./Block";

type FacadeProps = {
  width: number;
  depth: number;
  height: number;
  inset: number;
  frontBays: number;
  sideBays: number;
  glassColor: string;
  steelColor: string;
};

const PANEL_THICKNESS = 0.04;
const MULLION_SIZE = 0.045;

export function Facade({
  width,
  depth,
  height,
  inset,
  frontBays,
  sideBays,
  glassColor,
  steelColor,
}: FacadeProps) {
  const glassWidth = width - inset * 2;
  const glassDepth = depth - inset * 2;

  const frontBayWidth = glassWidth / frontBays;

  const sideSpan = glassDepth - PANEL_THICKNESS * 2;

  const sideBayWidth = sideSpan / sideBays;

  return (
    <group>
      {/* Front and rear glazing panels */}
      {[-1, 1].flatMap((side) =>
        Array.from({ length: frontBays }, (_, index) => (
          <Block
            key={`front-panel-${side}-${index}`}
            position={[
              -glassWidth / 2 + frontBayWidth * (index + 0.5),
              height / 2,
              side * (glassDepth / 2 - PANEL_THICKNESS / 2),
            ]}
            size={[frontBayWidth, height, PANEL_THICKNESS]}
            color={glassColor}
            roughness={0.3}
            metalness={0.15}
          />
        )),
      )}

      {/* Left and right glazing panels */}
      {[-1, 1].flatMap((side) =>
        Array.from({ length: sideBays }, (_, index) => (
          <Block
            key={`side-panel-${side}-${index}`}
            position={[
              side * (glassWidth / 2 - PANEL_THICKNESS / 2),
              height / 2,
              -sideSpan / 2 + sideBayWidth * (index + 0.5),
            ]}
            size={[PANEL_THICKNESS, height, sideBayWidth]}
            color={glassColor}
            roughness={0.18}
            metalness={0.35}
          />
        )),
      )}

      {/* Front and rear mullions */}
      {[-1, 1].flatMap((side) =>
        Array.from({ length: frontBays - 1 }, (_, index) => (
          <Block
            key={`front-mullion-${side}-${index}`}
            position={[
              -glassWidth / 2 + frontBayWidth * (index + 1),
              height / 2,
              side * (glassDepth / 2 + 0.015),
            ]}
            size={[MULLION_SIZE, height, MULLION_SIZE]}
            color={steelColor}
            roughness={0.45}
            metalness={0.3}
          />
        )),
      )}

      {/* Side mullions */}
      {[-1, 1].flatMap((side) =>
        Array.from({ length: sideBays - 1 }, (_, index) => (
          <Block
            key={`side-mullion-${side}-${index}`}
            position={[
              side * (glassWidth / 2 + 0.015),
              height / 2,
              -sideSpan / 2 + sideBayWidth * (index + 1),
            ]}
            size={[MULLION_SIZE, height, MULLION_SIZE]}
            color={steelColor}
            roughness={0.45}
            metalness={0.3}
          />
        )),
      )}
    </group>
  );
}
