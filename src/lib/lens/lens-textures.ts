const PLACEHOLDER = new Uint8Array([120, 110, 120, 255]);

const loadBitmap = async (image: HTMLImageElement) => {
  await image.decode();
  const response = await fetch(image.currentSrc || image.src);
  return createImageBitmap(await response.blob());
};

const configure = (gl: WebGL2RenderingContext) => {
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
};

export interface PhotoTexture {
  texture: WebGLTexture | null;
  aspect: number;
}

/** Starts as one flat pixel and becomes the photo when it has loaded. */
export const createPhotoTexture = (
  gl: WebGL2RenderingContext,
  image: HTMLImageElement | undefined,
  onReady: () => void,
): PhotoTexture => {
  const photo: PhotoTexture = { texture: gl.createTexture(), aspect: 1 };
  gl.bindTexture(gl.TEXTURE_2D, photo.texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, PLACEHOLDER);
  configure(gl);

  if (image) {
    loadBitmap(image)
      .then((bitmap) => {
        if (gl.isContextLost()) return;
        gl.bindTexture(gl.TEXTURE_2D, photo.texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
        configure(gl);
        photo.aspect = bitmap.width / bitmap.height;
        onReady();
      })
      .catch(() => undefined);
  }

  return photo;
};
