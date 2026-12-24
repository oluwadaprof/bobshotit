const SATELLITE_VALUES = 4;

export const SATELLITE_COUNT = 70;

export const createSphere = (columns: number, rows: number) => {
  const points: number[] = [];
  const triangles: number[] = [];

  for (let row = 0; row <= rows; row += 1) {
    for (let column = 0; column <= columns; column += 1) {
      const polar = (row / rows) * Math.PI;
      const around = (column / columns) * Math.PI * 2;
      points.push(
        Math.sin(polar) * Math.sin(around),
        Math.cos(polar),
        Math.sin(polar) * Math.cos(around),
      );

      if (row < rows && column < columns) {
        const corner = row * (columns + 1) + column;
        const below = corner + columns + 1;
        triangles.push(corner, below, corner + 1, below, below + 1, corner + 1);
      }
    }
  }

  return { points: new Float32Array(points), triangles: new Uint32Array(triangles) };
};

/** Seeded, so the dots around the lens sit in the same places on every visit. */
export const createSatellites = () => {
  let seed = 7;
  return Float32Array.from({ length: SATELLITE_COUNT * SATELLITE_VALUES }, () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  });
};
