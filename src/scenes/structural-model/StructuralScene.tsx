import { Canvas } from "@react-three/fiber";
import { Bounds, Environment, Lightformer } from "@react-three/drei";

import { Building, type BuildingMode } from "./geometry/Building";

type StructuralSceneProps = {
  mode: BuildingMode;
};

function StudioEnvironment() {
  return (
    <Environment
      background={false}
      resolution={128}
      frames={1}
      environmentIntensity={0.65}
    >
      {/* Large studio softbox */}
      <Lightformer
        form="rect"
        intensity={2.5}
        color="#F1F1ED"
        position={[-4, 5, 6]}
        scale={[5, 3]}
        target={[0, 0, 0]}
      />

      {/* Side reflection */}
      <Lightformer
        form="rect"
        intensity={1.25}
        color="#D8E3E8"
        position={[5, 3, 4]}
        scale={[2, 5]}
        target={[0, 0, 0]}
      />

      {/* Overhead reflection */}
      <Lightformer
        form="rect"
        intensity={1.7}
        color="#F1F1ED"
        position={[0, 7, -4]}
        scale={[5, 2]}
        target={[0, 0, 0]}
      />
    </Environment>
  );
}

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
      <StudioEnvironment />

      {/* Ambient illumination */}
      <ambientLight intensity={0.3} />

      <hemisphereLight args={["#D8D9D2", "#35302B", 0.6]} />

      {/* Primary studio light */}
      <directionalLight
        position={[-6, 10, 8]}
        intensity={1.75}
        color="#F1F1ED"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-normalBias={0.02}
      />

      {/* Fill light */}
      <directionalLight
        position={[7, 4, -5]}
        intensity={0.85}
        color="#D2D1CB"
      />

      <Bounds key={mode} fit clip observe margin={1.35}>
        <Building mode={mode} />
      </Bounds>
    </Canvas>
  );
}
