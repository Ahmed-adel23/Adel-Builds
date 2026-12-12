import { ringPaths } from './contours';

/* Topographic contour field: wobbly rings + sparse map numbers / binary
   digits. Colour comes from the parent's text colour (currentColor). */

export function ContourField({ rings, numbers, viewBox = '0 0 1440 900', className = '' }) {
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        {rings.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      {numbers &&
        numbers.map((n, i) => (
          <text key={i} x={n.x} y={n.y} fontSize={n.size ?? 11} fill="currentColor" opacity="0.7">
            {n.label}
          </text>
        ))}
    </svg>
  );
}

/* Hero contour map: a big ring system toward the photo side, a smaller one
   opposite, plus elevation numbers and sparse binary digits. */
export const HERO_RINGS = [
  ...ringPaths({ count: 9, cx: 1080, cy: 420, r0: 90, step: 95, seed: 11 }),
  ...ringPaths({ count: 5, cx: 170, cy: 730, r0: 55, step: 70, seed: 23 }),
];

export const HERO_NUMBERS = [
  { x: 1180, y: 300, label: '120' },
  { x: 1245, y: 520, label: '240' },
  { x: 980, y: 640, label: '360' },
  { x: 760, y: 300, label: '480' },
  { x: 300, y: 180, label: '0', size: 13 },
  { x: 520, y: 120, label: '1', size: 13 },
  { x: 1330, y: 150, label: '1', size: 13 },
  { x: 90, y: 420, label: '0', size: 13 },
  { x: 640, y: 780, label: '1', size: 13 },
  { x: 1120, y: 800, label: '0', size: 13 },
  { x: 420, y: 560, label: '1', size: 13 },
  { x: 860, y: 140, label: '0', size: 13 },
];

/* Denser rings that sit over the portrait in the dark treatment, so the
   face reads as a contour map. Two centres: one for the desktop photo
   position, one for the centred mobile photo. */
export const FACE_RINGS = [
  ...ringPaths({ count: 8, cx: 1140, cy: 280, r0: 40, step: 52, seed: 5, squash: 0.92 }),
  ...ringPaths({ count: 7, cx: 720, cy: 340, r0: 36, step: 54, seed: 9, squash: 0.92 }),
];

/* Code-window backdrop rings: wide, low, behind the editor. */
export const SCENE_RINGS = [
  ...ringPaths({ count: 7, cx: 720, cy: 470, r0: 180, step: 130, seed: 31 }),
  ...ringPaths({ count: 4, cx: 140, cy: 120, r0: 50, step: 72, seed: 41 }),
  ...ringPaths({ count: 4, cx: 1320, cy: 800, r0: 50, step: 72, seed: 53 }),
];

export const SCENE_NUMBERS = [
  { x: 220, y: 300, label: '0', size: 13 },
  { x: 1180, y: 220, label: '1', size: 13 },
  { x: 1300, y: 560, label: '0', size: 13 },
  { x: 140, y: 640, label: '1', size: 13 },
  { x: 560, y: 110, label: '1', size: 13 },
  { x: 920, y: 820, label: '0', size: 13 },
];
