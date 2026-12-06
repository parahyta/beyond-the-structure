import { Block, type Vector } from "./Block";
import { Facade } from "./Facade";
import { Frame } from "./Frame";
import { Foundation } from "./Foundation";

const materials = {
  concrete: "#D2CFC4",
  steel: "#566169",
  glass: "#78929A",
  base: "#777C7B",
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
  mode: BuildingMode;
};

function Floor({
  position,
  width,
  depth,
  height,
  columnsX,
  columnsZ,
  mode,
}: FloorProps) {
  const [x, , z] = position;

  return (
    <group position={position}>
      <Frame
        height={height}
        columnsX={columnsX.map((value) => value - x)}
        columnsZ={columnsZ.map((value) => value - z)}
        corePosition={[-0.8 - x, -0.6 - z]}
        steelColor={materials.steel}
        concreteColor={materials.concrete}
      />

      {mode === "exterior" && (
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
      )}

      {/* Upper concrete slab */}
      <Block
        position={[0, height + SLAB_THICKNESS / 2, 0]}
        size={[width, SLAB_THICKNESS, depth]}
        color={materials.concrete}
        surface="concrete"
      />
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
};

export function Building({ mode = "exterior" }: BuildingProps) {
  return (
    <group>
      {/* Mode-dependent foundation */}
      {mode === "structure" ? (
        <Foundation
          columnsX={LOWER_COLUMNS_X}
          columnsZ={COLUMNS_Z}
          concreteColor={materials.concrete}
          baseColor={materials.base}
        />
      ) : (
        <Block
          position={[0, -0.09, 0]}
          size={[5.6, 0.18, 4.4]}
          color={materials.base}
        />
      )}

      {/* Ground slab */}
      <Block
        position={[0, groundY / 2, 0]}
        size={[4.4, groundY, 3.2]}
        color={materials.concrete}
        surface="concrete"
      />

      {/* Ground level */}
      <Floor
        position={[0, groundY, 0]}
        width={4.4}
        depth={3.2}
        height={groundHeight}
        columnsX={LOWER_COLUMNS_X}
        columnsZ={COLUMNS_Z}
        mode={mode}
      />

      {/* First level */}
      <Floor
        position={[0, firstY, 0]}
        width={4.4}
        depth={3.2}
        height={firstHeight}
        columnsX={LOWER_COLUMNS_X}
        columnsZ={COLUMNS_Z}
        mode={mode}
      />

      {/* Upper setback */}
      <Floor
        position={[-0.45, terraceY, -0.2]}
        width={3.2}
        depth={2.6}
        height={0.96}
        columnsX={UPPER_COLUMNS_X}
        columnsZ={COLUMNS_Z}
        mode={mode}
      />
    </group>
  );
}
