import {
  useEffect,
  useRef,
  useSyncExternalStore,
  type ComponentRef,
  type RefObject,
} from "react";

import { Canvas, useThree } from "@react-three/fiber";
import {
  Bounds,
  Environment,
  Lightformer,
  OrbitControls,
  useBounds,
} from "@react-three/drei";

import { MathUtils, OrthographicCamera, Spherical, Vector3 } from "three";

import { zoomCamera } from "./camera/zoomCamera";

import { Building, type BuildingMode } from "./geometry/Building";

import type { AssemblyStage, AssemblyFocus } from "./geometry/assemblyStages";

export type CameraAction =
  | "zoom-in"
  | "zoom-out"
  | "rotate-left"
  | "rotate-right"
  | "rotate-up"
  | "rotate-down"
  | "reset";

export type CameraCommand = {
  id: number;
  action: CameraAction;
};

type Controls = ComponentRef<typeof OrbitControls>;

type StructuralSceneProps = {
  mode: BuildingMode;
  interactive: boolean;
  command: CameraCommand | null;
  stage: AssemblyStage;
  focus: AssemblyFocus;
};

const MIN_ZOOM = 5;
const MAX_ZOOM = 400;
const MIN_POLAR = Math.PI / 8;
const MAX_POLAR = Math.PI / 2.05;
const ROTATION_STEP = Math.PI / 12;
const ZOOM_STEP = 1.2;

function subscribeReducedMotion(callback: () => void) {
  if (typeof window.matchMedia !== "function") {
    return () => undefined;
  }

  const query = window.matchMedia("(prefers-reduced-motion: reduce)");

  query.addEventListener("change", callback);

  return () => query.removeEventListener("change", callback);
}

function getReducedMotion() {
  return (
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false
  );
}

function StudioEnvironment() {
  return (
    <Environment
      background={false}
      resolution={128}
      frames={1}
      environmentIntensity={0.65}
    >
      <Lightformer
        form="rect"
        intensity={2.5}
        color="#F1F1ED"
        position={[-4, 5, 6]}
        scale={[5, 3]}
        target={[0, 0, 0]}
      />

      <Lightformer
        form="rect"
        intensity={1.25}
        color="#D8E3E8"
        position={[5, 3, 4]}
        scale={[2, 5]}
        target={[0, 0, 0]}
      />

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

function CameraInteraction({
  interactive,
  reducedMotion,
  controlsRef,
}: {
  interactive: boolean;
  reducedMotion: boolean;
  controlsRef: RefObject<Controls | null>;
}) {
  const canvas = useThree((state) => state.gl.domElement);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      domElement={canvas}
      enabled={interactive}
      enableRotate={interactive}
      enableZoom={interactive}
      enablePan={false}
      enableDamping={interactive && !reducedMotion}
      dampingFactor={0.08}
      rotateSpeed={0.65}
      zoomSpeed={0.8}
      minZoom={MIN_ZOOM}
      maxZoom={MAX_ZOOM}
      minPolarAngle={MIN_POLAR}
      maxPolarAngle={MAX_POLAR}
    />
  );
}

function CameraActions({
  command,
  controlsRef,
}: {
  command: CameraCommand | null;
  controlsRef: RefObject<Controls | null>;
}) {
  const bounds = useBounds();

  const invalidate = useThree((state) => state.invalidate);

  const lastCommand = useRef<CameraCommand | null>(null);

  useEffect(() => {
    const controls = controlsRef.current;
    const camera = controls?.object;

    if (
      !command ||
      command === lastCommand.current ||
      !controls ||
      !(camera instanceof OrthographicCamera)
    ) {
      return;
    }

    lastCommand.current = command;

    // Stop an unfinished automatic camera transition.
    controls.dispatchEvent({
      type: "start",
      target: controls,
    });

    // Clear residual damping before applying a command.
    const damping = controls.enableDamping;

    controls.enableDamping = false;
    controls.update();
    controls.enableDamping = damping;

    if (command.action === "reset") {
      bounds.refresh();

      const { center, distance } = bounds.getSize();

      const position = new Vector3(8, 6, 9)
        .sub(center)
        .normalize()
        .multiplyScalar(distance)
        .add(center);

      bounds.moveTo(position).lookAt({ target: center }).fit().clip();

      invalidate();

      return;
    }

    if (command.action === "zoom-in" || command.action === "zoom-out") {
      const factor = command.action === "zoom-in" ? ZOOM_STEP : 1 / ZOOM_STEP;

      zoomCamera(camera, factor, MIN_ZOOM, MAX_ZOOM);
    } else {
      const offset = camera.position.clone().sub(controls.target);

      const spherical = new Spherical().setFromVector3(offset);

      switch (command.action) {
        case "rotate-left":
          spherical.theta -= ROTATION_STEP;
          break;

        case "rotate-right":
          spherical.theta += ROTATION_STEP;
          break;

        case "rotate-up":
          spherical.phi -= ROTATION_STEP;
          break;

        case "rotate-down":
          spherical.phi += ROTATION_STEP;
          break;
      }

      spherical.phi = MathUtils.clamp(spherical.phi, MIN_POLAR, MAX_POLAR);

      camera.position.setFromSpherical(spherical).add(controls.target);

      camera.lookAt(controls.target);
    }

    controls.update();
    invalidate();
  }, [command, bounds, controlsRef, invalidate]);

  return null;
}

export default function StructuralScene({
  mode,
  interactive,
  command,
  stage,
  focus,
}: StructuralSceneProps) {
  const controlsRef = useRef<Controls>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );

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

      <ambientLight intensity={0.3} />

      <hemisphereLight args={["#D8D9D2", "#35302B", 0.6]} />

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

      <directionalLight
        position={[7, 4, -5]}
        intensity={0.85}
        color="#D2D1CB"
      />

      <CameraInteraction
        interactive={interactive}
        reducedMotion={reducedMotion}
        controlsRef={controlsRef}
      />

      <Bounds
        fit
        clip
        observe
        margin={1.35}
        maxDuration={reducedMotion ? 0.001 : 0.65}
      >
        <Building
          mode={mode}
          stage={stage}
          reducedMotion={reducedMotion}
          focus={focus}
        />

        <CameraActions command={command} controlsRef={controlsRef} />
      </Bounds>
    </Canvas>
  );
}
