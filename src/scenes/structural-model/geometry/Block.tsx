export type Vector = [number, number, number];

type BlockProps = {
  position: Vector;
  size: Vector;
  color: string;
  roughness?: number;
  metalness?: number;
};

export function Block({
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
