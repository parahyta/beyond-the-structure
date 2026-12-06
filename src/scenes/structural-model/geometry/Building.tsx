type Vector = [number, number, number];

const materials = {
  concrete: "#D2CFC4",
  steel: "#566169",
  glass: "#78929A",
  base: "#777C7B",
};

const SLAB_THICKNESS = 0.14;

type BlockProps = {
  position: Vector;
  size: Vector;
  color: string;
  roughness?: number;
  metalness?: number;
};

function Block({
  position,
  size,
  color,
  roughness = 0.8,
  metalness = 0,
}: BlockProps) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />

      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
      />
    </mesh>
  );
}

type FloorProps = {
  position: Vector;
  width: number;
  depth: number;
  height: number;
  inset: number;
  frontBays: number;
  sideBays: number;
};

function Floor({
  position,
  width,
  depth,
  height,
  inset,
  frontBays,
  sideBays,
}: FloorProps) {
  const glassWidth = width - inset * 2;
  const glassDepth = depth - inset * 2;

  return (
    <group position={position}>
      {/* Recessed facade */}
      <Block
        position={[0, height / 2, 0]}
        size={[glassWidth, height, glassDepth]}
        color={materials.glass}
        roughness={0.3}
        metalness={0.15}
      />

      {/* Front and rear facade divisions */}
      {[-1, 1].map((side) =>
        Array.from({ length: frontBays - 1 }, (_, index) => (
          <Block
            key={`front-${side}-${index}`}
            position={[
              glassWidth * ((index + 1) / frontBays - 0.5),
              height / 2,
              side * (glassDepth / 2 + 0.015),
            ]}
            size={[0.045, height, 0.045]}
            color={materials.steel}
            roughness={0.45}
            metalness={0.3}
          />
        )),
      )}

      {/* Side facade divisions */}
      {[-1, 1].map((side) =>
        Array.from({ length: sideBays - 1 }, (_, index) => (
          <Block
            key={`side-${side}-${index}`}
            position={[
              side * (glassWidth / 2 + 0.015),
              height / 2,
              glassDepth * ((index + 1) / sideBays - 0.5),
            ]}
            size={[0.045, height, 0.045]}
            color={materials.steel}
            roughness={0.45}
            metalness={0.3}
          />
        )),
      )}

      {/* Upper slab */}
      <Block
        position={[0, height + SLAB_THICKNESS / 2, 0]}
        size={[width, SLAB_THICKNESS, depth]}
        color={materials.concrete}
      />
    </group>
  );
}

const groundY = 0.14;
const groundHeight = 0.96;

const firstY = groundY + groundHeight + SLAB_THICKNESS;

const firstHeight = 0.96;

const terraceY = firstY + firstHeight + SLAB_THICKNESS;

export function Building() {
  return (
    <group>
      {/* Presentation platform */}
      <Block
        position={[0, -0.09, 0]}
        size={[5.6, 0.18, 4.4]}
        color={materials.base}
      />

      {/* Ground slab */}
      <Block
        position={[0, groundY / 2, 0]}
        size={[4.4, groundY, 3.2]}
        color={materials.concrete}
      />

      {/* Ground level */}
      <Floor
        position={[0, groundY, 0]}
        width={4.4}
        depth={3.2}
        height={groundHeight}
        inset={0.08}
        frontBays={4}
        sideBays={3}
      />

      {/* First level */}
      <Floor
        position={[0, firstY, 0]}
        width={4.4}
        depth={3.2}
        height={firstHeight}
        inset={0.08}
        frontBays={4}
        sideBays={3}
      />

      {/* Upper setback */}
      <Floor
        position={[-0.45, terraceY, -0.2]}
        width={3.2}
        depth={2.6}
        height={0.96}
        inset={0.08}
        frontBays={4}
        sideBays={3}
      />
    </group>
  );
}
