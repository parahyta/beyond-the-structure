import { Block } from "./Block";

type FoundationProps = {
  columnsX: number[];
  columnsZ: number[];
  concreteColor: string;
  baseColor: string;
};

const PEDESTAL_HEIGHT = 0.16;
const CAP_HEIGHT = 0.24;
const CAP_WIDTH = 0.46;
const CAP_DEPTH = 0.5;

const PILE_HEIGHT = 0.65;
const PILE_RADIUS = 0.075;

const FOUNDATION_DEPTH = PEDESTAL_HEIGHT + CAP_HEIGHT + PILE_HEIGHT;

const BEAM_HEIGHT = 0.14;
const BEAM_WIDTH = 0.14;

const beamY = -PEDESTAL_HEIGHT - BEAM_HEIGHT / 2;

export function Foundation({
  columnsX,
  columnsZ,
  concreteColor,
  baseColor,
}: FoundationProps) {
  return (
    <group>
      {/* Presentation platform */}
      <Block
        position={[0, -FOUNDATION_DEPTH - 0.09, 0]}
        size={[5.6, 0.18, 4.4]}
        color={baseColor}
      />

      {/* Individual foundation assemblies */}
      {columnsX.flatMap((x) =>
        columnsZ.map((z) => (
          <group key={`foundation-${x}-${z}`} position={[x, 0, z]}>
            {/* Pedestal */}
            <Block
              position={[0, -PEDESTAL_HEIGHT / 2, 0]}
              size={[0.18, PEDESTAL_HEIGHT, 0.18]}
              color={concreteColor}
              surface="concrete"
            />

            {/* Pile cap */}
            <Block
              position={[0, -PEDESTAL_HEIGHT - CAP_HEIGHT / 2, 0]}
              size={[CAP_WIDTH, CAP_HEIGHT, CAP_DEPTH]}
              color={concreteColor}
              surface="concrete"
            />

            {/* Foundation piles */}
            {[-0.11, 0.11].map((offset) => (
              <mesh
                key={offset}
                position={[
                  offset,
                  -PEDESTAL_HEIGHT - CAP_HEIGHT - PILE_HEIGHT / 2,
                  0,
                ]}
                castShadow
                receiveShadow
              >
                <cylinderGeometry
                  args={[PILE_RADIUS, PILE_RADIUS, PILE_HEIGHT, 24]}
                />

                <meshStandardMaterial color={concreteColor} roughness={0.85} />
              </mesh>
            ))}
          </group>
        )),
      )}

      {/* Longitudinal foundation tie beams */}
      {columnsZ.flatMap((z) =>
        columnsX.map((x, index) => {
          const nextX = columnsX[index + 1];

          if (nextX === undefined) return null;

          return (
            <Block
              key={`tie-x-${x}-${z}`}
              position={[(x + nextX) / 2, beamY, z]}
              size={[nextX - x - CAP_WIDTH, BEAM_HEIGHT, BEAM_WIDTH]}
              color={concreteColor}
              surface="concrete"
            />
          );
        }),
      )}

      {/* Transverse foundation tie beams */}
      {columnsX.flatMap((x) =>
        columnsZ.map((z, index) => {
          const nextZ = columnsZ[index + 1];

          if (nextZ === undefined) return null;

          return (
            <Block
              key={`tie-z-${x}-${z}`}
              position={[x, beamY, (z + nextZ) / 2]}
              size={[BEAM_WIDTH, BEAM_HEIGHT, nextZ - z - CAP_DEPTH]}
              color={concreteColor}
              surface="concrete"
            />
          );
        }),
      )}
    </group>
  );
}
