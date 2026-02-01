import type { Point } from './types';
import { POINT_RADIUS, VERTEX_RADIUS, COLORS } from './constants';
import { closestPointInPolygon } from './geometry';

export function drawPolygon(
  ctx: CanvasRenderingContext2D,
  polygon: Point[],
  vertexRadius: number = VERTEX_RADIUS
): void {
  if (polygon.length < 2) return;

  ctx.strokeStyle = COLORS.polygonStroke;
  ctx.lineWidth = 2;
  ctx.fillStyle = COLORS.polygonFill;
  ctx.beginPath();
  ctx.moveTo(polygon[0].x, polygon[0].y);
  for (let i = 1; i < polygon.length; i++) {
    ctx.lineTo(polygon[i].x, polygon[i].y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = COLORS.vertex;
  for (const v of polygon) {
    ctx.beginPath();
    ctx.arc(v.x, v.y, vertexRadius, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawTestPoint(
  ctx: CanvasRenderingContext2D,
  point: Point,
  radius: number = POINT_RADIUS
): void {
  ctx.fillStyle = COLORS.testPoint;
  ctx.beginPath();
  ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = COLORS.testPoint;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(point.x, point.y, radius + 3, 0, Math.PI * 2);
  ctx.stroke();
}

export function drawClosestPoint(
  ctx: CanvasRenderingContext2D,
  testPoint: Point,
  closest: Point,
  pointRadius: number = POINT_RADIUS
): void {
  ctx.fillStyle = COLORS.closestPoint;
  ctx.beginPath();
  ctx.arc(closest.x, closest.y, pointRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = COLORS.closestLine;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.moveTo(testPoint.x, testPoint.y);
  ctx.lineTo(closest.x, closest.y);
  ctx.stroke();
  ctx.setLineDash([]);
}

export function redraw(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  polygon: Point[],
  testPoint: Point
): void {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (polygon.length >= 3) {
    drawPolygon(ctx, polygon);
    const closest = closestPointInPolygon(polygon, testPoint);
    drawClosestPoint(ctx, testPoint, closest);
  }
  drawTestPoint(ctx, testPoint);
}
