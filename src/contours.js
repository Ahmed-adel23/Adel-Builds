// Deterministic topographic contour rings (wobbly closed curves).
// Seeded so the pattern is identical on every render and every build.

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generate closed wobbly-ring path strings.
 * @param {object} opts
 * @param {number} opts.count  number of rings
 * @param {number} opts.cx     centre x (viewBox units)
 * @param {number} opts.cy     centre y (viewBox units)
 * @param {number} opts.r0     first ring radius
 * @param {number} opts.step   radius step between rings
 * @param {number} opts.seed   deterministic seed
 * @param {number} opts.wobble wobble amplitude (fraction of radius)
 * @param {number} opts.squash vertical squash (1 = circle)
 * @returns {string[]} SVG path `d` strings
 */
export function ringPaths({
  count = 8,
  cx = 0,
  cy = 0,
  r0 = 60,
  step = 60,
  seed = 7,
  wobble = 0.16,
  squash = 0.72,
  points = 56,
} = {}) {
  const rand = mulberry32(seed);
  const paths = [];
  for (let i = 0; i < count; i++) {
    const r = r0 + i * step;
    const phases = [rand() * Math.PI * 2, rand() * Math.PI * 2, rand() * Math.PI * 2];
    const amps = [wobble * (0.6 + rand() * 0.4), wobble * 0.5 * rand(), wobble * 0.3 * rand()];
    let d = '';
    for (let p = 0; p <= points; p++) {
      const a = (p / points) * Math.PI * 2;
      const n =
        amps[0] * Math.sin(3 * a + phases[0]) +
        amps[1] * Math.sin(5 * a + phases[1]) +
        amps[2] * Math.sin(8 * a + phases[2]);
      const rr = r * (1 + n);
      const x = cx + Math.cos(a) * rr;
      const y = cy + Math.sin(a) * rr * squash;
      d += (p === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    paths.push(d + 'Z');
  }
  return paths;
}
