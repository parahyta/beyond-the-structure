import { Block, type Vector } from "./Block";
import { Facade } from "./Facade";
import { Frame } from "./Frame";
import { Foundation } from "./Foundation";

import { AssemblyPart } from "./AssemblyPart";

import type { AssemblyStage, AssemblyFocus } from "./assemblyStages";

const materials = {
  concrete: "#D2CFC4",
  steel: "#566169",
  glass: "#78929A",
  base: "#777C7B",
  highlight: "#C6AA7E",
};

const SLAB_THICKNESS = 0.14;

export type BuildingMode = "exterior" | "structure";

type FloorProps = {
  position: Vector;
  width: number;
  depth: number;
  height: number;
  columnsX: number[];
  columnsZ: number[];
  shown: boolean;
  showFacade: boolean;
  reducedMotion: boolean;
  delay: number;
  focus: AssemblyFocus;
  isUpperLevel?: boolean;
};

function Floor({
  position,
  width,
  depth,
  height,
  columnsX,
  columnsZ,
  shown,
  showFacade,
  reducedMotion,
  delay,
  focus,
  isUpperLevel = false,
}: FloorProps) {
  const [x, , z] = position;

  return (
    <group position={position}>
      {/* Structural frame */}
      <AssemblyPart shown={shown} delay={delay} reducedMotion={reducedMotion}>
        <Frame
          height={height}
          columnsX={columnsX.map((value) => value - x)}
          columnsZ={columnsZ.map((value) => value - z)}
          corePosition={[-0.8 - x, -0.6 - z]}
          steelColor={focus === "frame" ? materials.highlight : materials.steel}
          concreteColor={
            focus === "core" ? materials.highlight : materials.concrete
          }
        />
      </AssemblyPart>

      {/* Concrete slab */}
      <AssemblyPart
        shown={shown}
        delay={delay + 0.18}
        reducedMotion={reducedMotion}
      >
        <Block
          position={[0, height + SLAB_THICKNESS / 2, 0]}
          size={[width, SLAB_THICKNESS, depth]}
          color={
            focus === "roof" && isUpperLevel
              ? materials.highlight
              : materials.concrete
          }
          surface="concrete"
        />
      </AssemblyPart>

      {/* Exterior facade */}
      <AssemblyPart
        shown={shown && showFacade}
        delay={delay + 0.3}
        reducedMotion={reducedMotion}
      >
        <Facade
          width={width}
          depth={depth}
          height={height}
          inset={0.08}
          frontBays={4}
          sideBays={3}
          glassColor={materials.glass}
          steelColor={materials.steel}
        />
      </AssemblyPart>
    </group>
  );
}

const groundY = 0.14;
const groundHeight = 0.96;

const firstY = groundY + groundHeight + SLAB_THICKNESS;

const firstHeight = 0.96;

const terraceY = firstY + firstHeight + SLAB_THICKNESS;

const LOWER_COLUMNS_X = [-1.8, -0.45, 0.9, 1.8];
const UPPER_COLUMNS_X = [-1.8, -0.45, 0.9];
const COLUMNS_Z = [-1.25, 0.85];

type BuildingProps = {
  mode?: BuildingMode;
  stage?: AssemblyStage;
  reducedMotion?: boolean;
  focus?: AssemblyFocus;
};

export function Building({
  mode = "exterior",
  stage = mode,
  reducedMotion = false,
  focus = "none",
}: BuildingProps) {
  const showFacade = stage === "exterior";

  const showFoundation = stage !== "exterior";

  const showGround = stage !== "foundation";

  const showFirst =
    stage === "two-levels" || stage === "structure" || stage === "exterior";

  const showUpper = stage === "structure" || stage === "exterior";

  return (
    <group>
      {/* Fixed invisible framing envelope */}
      <mesh visible={false} position={[0, 1.105, 0]}>
        <boxGeometry args={[5.6, 4.67, 4.4]} />
        <meshBasicMaterial />
      </mesh>

      {/* Exterior presentation platform */}
      <group visible={!showFoundation}>
        <Block
          position={[0, -0.09, 0]}
          size={[5.6, 0.18, 4.4]}
          color={materials.base}
        />
      </group>

      {/* Foundation assembly */}
      <AssemblyPart shown={showFoundation} reducedMotion={reducedMotion}>
        <Foundation
          columnsX={LOWER_COLUMNS_X}
          columnsZ={COLUMNS_Z}
          concreteColor={
            focus === "foundation" ? materials.highlight : materials.concrete
          }
          baseColor={materials.base}
        />
      </AssemblyPart>

      {/* Ground slab */}
      <AssemblyPart shown={showGround} reducedMotion={reducedMotion}>
        <Block
          position={[0, groundY / 2, 0]}
          size={[4.4, groundY, 3.2]}
          color={materials.concrete}
          surface="concrete"
        />
      </AssemblyPart>

      {/* Ground level */}
      <Floor
        position={[0, groundY, 0]}
        width={4.4}
        depth={3.2}
        height={groundHeight}
        columnsX={LOWER_COLUMNS_X}
        columnsZ={COLUMNS_Z}
        shown={showGround}
        showFacade={showFacade}
        reducedMotion={reducedMotion}
        delay={0.1}
        focus={focus}
      />

      {/* First level */}
      <Floor
        position={[0, firstY, 0]}
        width={4.4}
        depth={3.2}
        height={firstHeight}
        columnsX={LOWER_COLUMNS_X}
        columnsZ={COLUMNS_Z}
        shown={showFirst}
        showFacade={showFacade}
        reducedMotion={reducedMotion}
        delay={0.35}
        focus={focus}
      />

      {/* Upper setback */}
      <Floor
        position={[-0.45, terraceY, -0.2]}
        width={3.2}
        depth={2.6}
        height={0.96}
        columnsX={UPPER_COLUMNS_X}
        columnsZ={COLUMNS_Z}
        shown={showUpper}
        showFacade={showFacade}
        reducedMotion={reducedMotion}
        delay={0.6}
        focus={focus}
        isUpperLevel
      />
    </group>
  );
}
