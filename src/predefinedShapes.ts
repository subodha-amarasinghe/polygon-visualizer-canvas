import type { Point } from './types';
import type { PredefinedShapeName } from './types';

export interface ShapeData {
  polygon: Point[];
  testPoint: Point;
}

const CENTER = { x: 500, y: 300 };
const RADIUS = 150;

function regularPolygon(center: Point, radius: number, sideCount: number): Point[] {
  const points: Point[] = [];
  const fullCircle = 2 * Math.PI;
  const angleStep = fullCircle / sideCount;

  for (let i = 0; i < sideCount; i++) {
    const angle = Math.PI / 2 + i * angleStep;
    points.push({
      x: center.x + radius * Math.cos(angle),
      y: center.y + radius * Math.sin(angle),
    });
  }
  return points;
}

const SHAPES: Record<PredefinedShapeName, ShapeData> = {
  square: {
    polygon: [
      { x: CENTER.x - RADIUS, y: CENTER.y - RADIUS },
      { x: CENTER.x + RADIUS, y: CENTER.y - RADIUS },
      { x: CENTER.x + RADIUS, y: CENTER.y + RADIUS },
      { x: CENTER.x - RADIUS, y: CENTER.y + RADIUS },
    ],
    testPoint: { ...CENTER },
  },
  lShape: {
    polygon: [
      { x: 300, y: 150 },
      { x: 400, y: 150 },
      { x: 400, y: 350 },
      { x: 600, y: 350 },
      { x: 600, y: 450 },
      { x: 300, y: 450 },
    ],
    testPoint: { ...CENTER },
  },
  triangle: {
    polygon: [
      { x: CENTER.x, y: CENTER.y - RADIUS },
      { x: CENTER.x - RADIUS, y: CENTER.y + RADIUS },
      { x: CENTER.x + RADIUS, y: CENTER.y + RADIUS },
    ],
    testPoint: { ...CENTER },
  },
  pentagon: {
    polygon: regularPolygon(CENTER, RADIUS, 5),
    testPoint: { ...CENTER },
  },
  hexagon: {
    polygon: regularPolygon(CENTER, RADIUS, 6),
    testPoint: { ...CENTER },
  },
};

export function getPredefinedShape(name: PredefinedShapeName): ShapeData {
  const data = SHAPES[name];
  if (!data) return { polygon: [], testPoint: { ...CENTER } };
  return {
    polygon: data.polygon.map((p) => ({ ...p })),
    testPoint: { ...data.testPoint },
  };
}
