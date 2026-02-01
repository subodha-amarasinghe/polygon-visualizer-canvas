
import type { Point } from './types';

function pointOnSegment(p: Point, a: Point, b: Point): boolean {
  const segmentMinX = Math.min(a.x, b.x);
  const segmentMaxX = Math.max(a.x, b.x);
  const segmentMinY = Math.min(a.y, b.y);
  const segmentMaxY = Math.max(a.y, b.y);

  if (p.x < segmentMinX || p.x > segmentMaxX || p.y < segmentMinY || p.y > segmentMaxY) {
    return false;
  }

  const crossProduct =
    (p.x - a.x) * (b.y - a.y) - (p.y - a.y) * (b.x - a.x);
  return crossProduct === 0;
}


export function pointInPolygon(point: Point, poly: Point[]): boolean {
  if (poly.length < 3) return false;

  for (let i = 0, prev = poly.length - 1; i < poly.length; prev = i++) {
    if (pointOnSegment(point, poly[prev], poly[i])) return true;
  }

  let crossingCount = 0;
  for (let i = 0, prev = poly.length - 1; i < poly.length; prev = i++) {
    const edgeStart = poly[prev];
    const edgeEnd = poly[i];

    const edgeStraddlesHorizontalLine =
      (edgeStart.y > point.y) !== (edgeEnd.y > point.y);
    if (!edgeStraddlesHorizontalLine) continue;

    const edgeFraction = (point.y - edgeStart.y) / (edgeEnd.y - edgeStart.y);
    const crossingX = edgeStart.x + edgeFraction * (edgeEnd.x - edgeStart.x);

    if (point.x < crossingX) crossingCount++;
  }

  return crossingCount % 2 === 1;
}

export function distSquared(p1: Point, p2: Point): number {
  const deltaX = p1.x - p2.x;
  const deltaY = p1.y - p2.y;
  return deltaX * deltaX + deltaY * deltaY;
}

function closestPointOnSegment(point: Point, segStart: Point, segEnd: Point): Point {
  const segDx = segEnd.x - segStart.x;
  const segDy = segEnd.y - segStart.y;
  const segmentLengthSq = segDx * segDx + segDy * segDy;

  if (segmentLengthSq === 0) {
    return { x: segStart.x, y: segStart.y };
  }

  const fromStartToPointX = point.x - segStart.x;
  const fromStartToPointY = point.y - segStart.y;
  const projection = (fromStartToPointX * segDx + fromStartToPointY * segDy) / segmentLengthSq;

  const t = Math.max(0, Math.min(1, projection));

  return {
    x: segStart.x + t * segDx,
    y: segStart.y + t * segDy,
  };
}

export function closestPointInPolygon(poly: Point[], pos: Point): Point {
  if (poly.length < 3) return { x: pos.x, y: pos.y };
  if (pointInPolygon(pos, poly)) return { x: pos.x, y: pos.y };

  let bestPoint: Point | null = null;
  let bestDistSq = Infinity;

  for (let i = 0; i < poly.length; i++) {
    const edgeStart = poly[i];
    const edgeEnd = poly[(i + 1) % poly.length];
    const candidate = closestPointOnSegment(pos, edgeStart, edgeEnd);
    const distSq = distSquared(pos, candidate);

    if (distSq < bestDistSq) {
      bestDistSq = distSq;
      bestPoint = candidate;
    }
  }

  return bestPoint ?? { x: pos.x, y: pos.y };
}

export function isPointNear(p: Point, target: Point, radius: number): boolean {
  return distSquared(p, target) <= radius * radius;
}
