import { concreteTextures } from "../materials/concreteTexture";

export type Vector = [number, number, number];

type BlockProps = {
  position: Vector;
  size: Vector;
  color: string;
  roughness?: number;
  metalness?: number;
  surface?: "plain" | "concrete";
};

export function Block({
  position,
  size,
  color,
  roughness = 0.8,
  metalness = 0,
  surface = "plain",
}: BlockProps) {
  const isConcrete = surface === "concrete";

  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />

      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
        map={isConcrete ? concreteTextures.color : null}
        bumpMap={isConcrete ? concreteTextures.bump : null}
        bumpScale={isConcrete ? 0.015 : 0}
      />
    </mesh>
  );
}
