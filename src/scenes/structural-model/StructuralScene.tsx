import { Canvas } from "@react-three/fiber";
import { Bounds } from "@react-three/drei";

import { Building, type BuildingMode } from "./geometry/Building";

type StructuralSceneProps = {
  mode: BuildingMode;
};

export default function StructuralScene({ mode }: StructuralSceneProps) {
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

      <Bounds key={mode} fit clip observe margin={1.35}>
        <Building mode={mode} />
      </Bounds>
    </Canvas>
  );
}
