import { Block } from "./Block";

type FrameProps = {
  height: number;
  columnsX: number[];
  columnsZ: number[];
  corePosition: [number, number];
  steelColor: string;
  concreteColor: string;
};

const COLUMN_SIZE = 0.12;
const BEAM_HEIGHT = 0.14;

export function Frame({
  height,
  columnsX,
  columnsZ,
  corePosition,
  steelColor,
  concreteColor,
}: FrameProps) {
  const columnHeight = height - BEAM_HEIGHT;

  const minX = Math.min(...columnsX);
  const maxX = Math.max(...columnsX);
  const minZ = Math.min(...columnsZ);
  const maxZ = Math.max(...columnsZ);

  const beamY = height - BEAM_HEIGHT / 2;

  return (
    <group>
      {/* Vertical columns */}
      {columnsX.flatMap((x) =>
        columnsZ.map((z) => (
          <Block
            key={`column-${x}-${z}`}
            position={[x, columnHeight / 2, z]}
            size={[COLUMN_SIZE, columnHeight, COLUMN_SIZE]}
            color={steelColor}
            roughness={0.5}
            metalness={0.2}
          />
        )),
      )}

      {/* Longitudinal beams */}
      {columnsZ.map((z) => (
        <Block
          key={`beam-x-${z}`}
          position={[(minX + maxX) / 2, beamY, z]}
          size={[maxX - minX + COLUMN_SIZE, BEAM_HEIGHT, COLUMN_SIZE]}
          color={steelColor}
        />
      ))}

      {/* Transverse beams */}
      {columnsX.map((x) => (
        <Block
          key={`beam-z-${x}`}
          position={[x, beamY, (minZ + maxZ) / 2]}
          size={[COLUMN_SIZE, BEAM_HEIGHT, maxZ - minZ - COLUMN_SIZE]}
          color={steelColor}
        />
      ))}

      {/* Conceptual structural core */}
      <Block
        position={[corePosition[0], height / 2, corePosition[1]]}
        size={[0.65, height, 0.65]}
        color={concreteColor}
        surface="concrete"
      />
    </group>
  );
}
