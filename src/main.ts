import type { Point, PredefinedShapeName } from './types';
import { POINT_RADIUS } from './constants';
import { isPointNear } from './geometry';
import { getPredefinedShape } from './predefinedShapes';
import { redraw as renderRedraw } from './render';

let polygon: Point[] = [];
let testPoint: Point = { x: 400, y: 300 };
let isDragging = false;
let isAddingVertices = true;
let dragOffset: Point = { x: 0, y: 0 };

// --- initialize canvas  ---
const canvas = document.getElementById('canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;

function getMousePos(e: MouseEvent): Point {
  const rect = canvas.getBoundingClientRect();
  return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}

function updateVertexCount(): void {
  const el = document.getElementById('vertexCount');
  if (el) el.textContent = String(polygon.length);
}

function redraw(): void {
  renderRedraw(ctx, canvas, polygon, testPoint);
}

// --- mouse events ---
const hitRadius = POINT_RADIUS + 5;

canvas.addEventListener('mousedown', (e: MouseEvent) => {
  const pos = getMousePos(e);
  if (isAddingVertices) {
    polygon.push(pos);
    updateVertexCount();
  } else if (isPointNear(pos, testPoint, hitRadius)) {
    isDragging = true;
    dragOffset = { x: pos.x - testPoint.x, y: pos.y - testPoint.y };
  }
  redraw();
});

canvas.addEventListener('mousemove', (e: MouseEvent) => {
  const pos = getMousePos(e);
  if (isDragging) {
    testPoint = { x: pos.x - dragOffset.x, y: pos.y - dragOffset.y };
    redraw();
  } else {
    if (!isAddingVertices && isPointNear(pos, testPoint, hitRadius)) {
      canvas.style.cursor = 'grab';
    } else if (isAddingVertices) {
      canvas.style.cursor = 'crosshair';
    } else {
      canvas.style.cursor = 'default';
    }
  }
});

canvas.addEventListener('mouseup', () => {
  isDragging = false;
  canvas.style.cursor = isAddingVertices ? 'crosshair' : 'default';
});

canvas.addEventListener('mouseleave', () => {
  isDragging = false;
});



// --- Button Controls  ---
function clearPolygon(): void {
  polygon = [];
  updateVertexCount();
  redraw();
}

function setMode(mode: 'add' | 'drag'): void {
  isAddingVertices = mode === 'add';
  const modeEl = document.getElementById('mode');
  if (modeEl) modeEl.textContent = isAddingVertices ? 'Click to add vertices' : 'Drag test point';
  const addRadio = document.getElementById('modeAdd') as HTMLInputElement | null;
  const dragRadio = document.getElementById('modeDrag') as HTMLInputElement | null;
  if (addRadio) addRadio.checked = isAddingVertices;
  if (dragRadio) dragRadio.checked = !isAddingVertices;
  canvas.style.cursor = isAddingVertices ? 'crosshair' : 'default';
}

function generatePredefinedPolygon(name: string): void {
  const data = getPredefinedShape(name as PredefinedShapeName);
  polygon = data.polygon;
  testPoint = data.testPoint;
  updateVertexCount();
  redraw();
}

declare global {
  interface Window {
    generatePredefinedPolygon: typeof generatePredefinedPolygon;
    clearPolygon: typeof clearPolygon;
    setMode: typeof setMode;
  }
}
window.generatePredefinedPolygon = generatePredefinedPolygon;
window.clearPolygon = clearPolygon;
window.setMode = setMode;

redraw();
