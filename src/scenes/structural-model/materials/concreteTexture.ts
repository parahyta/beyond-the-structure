import {
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  LinearSRGBColorSpace,
  RGBAFormat,
} from "three";

const SIZE = 128;

function createConcreteTextures() {
  const colorData = new Uint8Array(SIZE * SIZE * 4);
  const bumpData = new Uint8Array(SIZE * SIZE * 4);

  let seed = 42;

  for (let i = 0; i < SIZE * SIZE; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;

    const noise = seed / 4294967296;

    const color = Math.round(215 + noise * 40);
    const bump = Math.round(70 + noise * 160);

    const offset = i * 4;

    colorData.set([color, color, color, 255], offset);

    bumpData.set([bump, bump, bump, 255], offset);
  }

  const colorTexture = new DataTexture(colorData, SIZE, SIZE, RGBAFormat);

  const bumpTexture = new DataTexture(bumpData, SIZE, SIZE, RGBAFormat);

  colorTexture.colorSpace = LinearSRGBColorSpace;

  for (const texture of [colorTexture, bumpTexture]) {
    texture.magFilter = LinearFilter;
    texture.minFilter = LinearMipmapLinearFilter;
    texture.generateMipmaps = true;
    texture.needsUpdate = true;
  }

  return {
    color: colorTexture,
    bump: bumpTexture,
  };
}

export const concreteTextures = createConcreteTextures();
