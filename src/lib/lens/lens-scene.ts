import { OCCASIONS, type Occasion } from '../../constants/occasions';

import { LENS_FORMS, mixColour } from './lens-forms';
import { createSatellites, createSphere, SATELLITE_COUNT } from './lens-geometry';
import { createProgram, createVertexArray, type LensProgram } from './lens-program';
import { createPhotoTexture } from './lens-textures';
import {
  DOT_FRAGMENT_SHADER,
  DOT_VERTEX_SHADER,
  FORM_FRAGMENT_SHADER,
  FORM_VERTEX_SHADER,
} from './shaders';

const MAX_PIXEL_RATIO = 1.5;
const LOW_PIXEL_RATIO = 0.75;
const SMALL_SCREEN = 768;
const RAVE_INDEX = OCCASIONS.indexOf('raves');

export interface LensPlace {
  x: number;
  y: number;
  radius: number;
}

export interface LensFrame {
  weights: Float32Array;
  time: number;
  pulse: number;
  rotation: readonly [number, number];
  direction: readonly [number, number, number];
  bulge: number;
  place: LensPlace;
}

export type LensPhotos = Partial<Record<Occasion, HTMLImageElement>>;

const matchCanvasSize = (canvas: HTMLCanvasElement, ratio: number) => {
  const width = Math.round(canvas.offsetWidth * ratio);
  const height = Math.round(canvas.offsetHeight * ratio);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
};

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|software|basic render/i;

/** True when the processor would have to draw the lens because there is no graphics card. */
const isSoftwareRendered = (gl: WebGL2RenderingContext) => {
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const name = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '';
  return SOFTWARE_RENDERER.test(String(name));
};

/** Returns null when the browser has no WebGL2, so the caller can show the flat photo. */
export const createLensScene = (
  canvas: HTMLCanvasElement,
  photos: LensPhotos,
  onPhoto: () => void,
) => {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    powerPreference: 'low-power',
    // Without a graphics card the flat photo is better than a slow lens.
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl || isSoftwareRendered(gl)) return null;

  let pixelRatio = MAX_PIXEL_RATIO;
  const isSmall = window.innerWidth < SMALL_SCREEN;
  const sphere = isSmall ? createSphere(132, 76) : createSphere(180, 104);
  const form = createProgram(gl, FORM_VERTEX_SHADER, FORM_FRAGMENT_SHADER);
  const dots = createProgram(gl, DOT_VERTEX_SHADER, DOT_FRAGMENT_SHADER);
  const formVertices = createVertexArray(
    gl,
    form,
    { name: 'd', size: 3, data: sphere.points },
    sphere.triangles,
  );
  const dotVertices = createVertexArray(gl, dots, {
    name: 's',
    size: 4,
    data: createSatellites(),
  });
  const textures = OCCASIONS.map((occasion) => createPhotoTexture(gl, photos[occasion], onPhoto));
  const focus = OCCASIONS.flatMap((occasion) => [...LENS_FORMS[occasion].focus]);

  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const bindProgram = (
    { program, uniform }: LensProgram,
    vertices: WebGLVertexArrayObject | null,
    { weights, time, pulse, place }: LensFrame,
  ) => {
    const { offsetWidth: width, offsetHeight: height } = canvas;
    gl.useProgram(program);
    gl.bindVertexArray(vertices);
    gl.uniform1fv(uniform('uW'), weights);
    gl.uniform1f(uniform('uT'), time);
    gl.uniform1f(uniform('uPulse'), pulse);
    gl.uniform4f(
      uniform('uPlace'),
      (place.x / width) * 2 - 1,
      1 - (place.y / height) * 2,
      (place.radius / width) * 2,
      (place.radius / height) * 2,
    );
  };

  const drawForm = (frame: LensFrame) => {
    const { uniform } = form;
    bindProgram(form, formVertices, frame);
    gl.uniform2fv(uniform('uRot'), frame.rotation);
    gl.uniform3fv(uniform('uDir'), frame.direction);
    gl.uniform1f(uniform('uAmt'), frame.bulge);
    gl.uniform3fv(uniform('uRim'), mixColour(frame.weights, 'rim'));
    gl.uniform1f(uniform('uFacet'), Math.max(0, Math.min(1, frame.weights[RAVE_INDEX])) * 0.75);
    textures.forEach(({ texture }, index) => {
      gl.activeTexture(gl.TEXTURE0 + index);
      gl.bindTexture(gl.TEXTURE_2D, texture);
    });
    gl.uniform1iv(uniform('uTex'), [...textures.keys()]);
    gl.uniform1fv(
      uniform('uAspect'),
      textures.map(({ aspect }) => aspect),
    );
    gl.uniform3fv(uniform('uFocus'), focus);
    gl.drawElements(gl.TRIANGLES, sphere.triangles.length, gl.UNSIGNED_INT, 0);
  };

  const drawDots = (frame: LensFrame, ratio: number) => {
    bindProgram(dots, dotVertices, frame);
    gl.uniform1f(dots.uniform('uPx'), frame.place.radius * ratio);
    gl.uniform3fv(dots.uniform('uDot'), mixColour(frame.weights, 'dot'));
    gl.drawArrays(gl.POINTS, 0, SATELLITE_COUNT);
  };

  const draw = (frame: LensFrame) => {
    if (!canvas.offsetWidth || !canvas.offsetHeight) return;
    const ratio = Math.min(window.devicePixelRatio || 1, pixelRatio);
    matchCanvasSize(canvas, ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    drawForm(frame);
    drawDots(frame, ratio);
  };

  const lowerDetail = () => {
    pixelRatio = LOW_PIXEL_RATIO;
  };

  const dispose = () => gl.getExtension('WEBGL_lose_context')?.loseContext();

  return { draw, lowerDetail, dispose };
};
