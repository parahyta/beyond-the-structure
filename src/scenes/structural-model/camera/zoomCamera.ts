import { MathUtils, type OrthographicCamera } from "three";

export function zoomCamera(
  camera: OrthographicCamera,
  factor: number,
  minZoom: number,
  maxZoom: number,
) {
  camera.zoom = MathUtils.clamp(camera.zoom * factor, minZoom, maxZoom);

  camera.updateProjectionMatrix();
}
