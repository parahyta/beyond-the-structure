import { Canvas } from "@react-three/fiber";
import { Bounds } from "@react-three/drei";

type Vector = [number, number, number];

const materials = {
  concrete: "#D2CFC4",
  steel: "#566169",
  glass: "#78929A",
  base: "#777C7B",
};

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
};

function Floor({ position, width, depth }: FloorProps) {
  const glassWidth = width - 0.16;
  const glassDepth = depth - 0.16;

  return (
    <group position={position}>
      {/* Recessed glazing */}
      <Block
        position={[0, 0.48, 0]}
        size={[glassWidth, 0.96, glassDepth]}
        color={materials.glass}
        roughness={0.3}
        metalness={0.15}
      />

      {/* Front and rear mullions */}
      {[-1, 1].map((side) =>
        [-1 / 3, 0, 1 / 3].map((offset) => (
          <Block
            key={`front-${side}-${offset}`}
            position={[
              glassWidth * offset,
              0.48,
              side * (glassDepth / 2 + 0.015),
            ]}
            size={[0.05, 0.96, 0.05]}
            color={materials.steel}
            roughness={0.45}
            metalness={0.3}
          />
        )),
      )}

      {/* Side mullions */}
      {[-1, 1].map((side) =>
        [-0.25, 0.25].map((offset) => (
          <Block
            key={`side-${side}-${offset}`}
            position={[
              side * (glassWidth / 2 + 0.015),
              0.48,
              glassDepth * offset,
            ]}
            size={[0.05, 0.96, 0.05]}
            color={materials.steel}
            roughness={0.45}
            metalness={0.3}
          />
        )),
      )}

      {/* Concrete slab */}
      <Block
        position={[0, 1.03, 0]}
        size={[width, 0.14, depth]}
        color={materials.concrete}
      />
    </group>
  );
}

function StudyModel() {
  return (
    <group>
      {/* Thin presentation base */}
      <Block
        position={[0, -0.09, 0]}
        size={[5.6, 0.18, 4.4]}
        color={materials.base}
      />

      {/* Ground floor slab */}
      <Block
        position={[0, 0.07, 0]}
        size={[4.4, 0.14, 3.2]}
        color={materials.concrete}
      />

      {/* Ground level */}
      <Floor position={[0, 0.14, 0]} width={4.4} depth={3.2} />

      {/* First level */}
      <Floor position={[0, 1.24, 0]} width={4.4} depth={3.2} />

      {/* Setback upper level */}
      <Floor position={[-0.45, 2.34, -0.2]} width={3.2} depth={2.6} />
    </group>
  );
}

export default function StructuralScene() {
  return (
    <Canvas
      orthographic
      shadows
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{
        position: [8, 6, 9],
        zoom: 60,
        near: 0.1,
        far: 100,
      }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      }}
      onCreated={({ gl }) => {
        gl.setClearColor("#000000", 0);
      }}
      fallback={
        <div className="scene-fallback">
          <span>Structural model</span>
          <p>3D preview unavailable.</p>
        </div>
      }
    >
      <ambientLight intensity={0.5} />

      <hemisphereLight args={["#D8D9D2", "#35302B", 0.7]} />

      <directionalLight
        position={[-6, 10, 8]}
        intensity={2.2}
        color="#F1F1ED"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-normalBias={0.02}
      />

      <directionalLight
        position={[7, 4, -5]}
        intensity={0.65}
        color="#D2D1CB"
      />

      <Bounds fit clip observe margin={1.35}>
        <StudyModel />
      </Bounds>
    </Canvas>
  );
}
