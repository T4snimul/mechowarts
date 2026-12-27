import { RUET, type Point, type Size, type View } from "@/lib/alumni/map";
import type { Shapes } from "./use-shapes";

/** Draws the map like a technical drawing, in the colours of the theme. */
export function drawMap(
  canvas: HTMLCanvasElement,
  {
    view,
    size,
    shapes,
    pins,
    drawn,
  }: {
    view: View;
    size: Size;
    shapes: Shapes | null;
    pins: Point[];
    /** How much of the ways from RUET is there, from 0 to 1. */
    drawn: number;
  },
) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const sharp = Math.min(window.devicePixelRatio || 1, 2.5);
  const [width, height] = [size.width * sharp, size.height * sharp];
  if (canvas.width !== Math.round(width)) canvas.width = width;
  if (canvas.height !== Math.round(height)) canvas.height = height;
  const css = getComputedStyle(canvas);
  const colour = (name: string) => css.getPropertyValue("--" + name).trim();
  const { k } = view;
  const left = size.width / 2 - view.x * k;
  const top = size.height / 2 - view.y * k;
  const at = (point: Point) => [left + point.x * k, top + point.y * k] as const;

  context.setTransform(sharp, 0, 0, sharp, 0, 0);
  context.clearRect(0, 0, size.width, size.height);

  // Squared paper, which grows with the map and has RUET on a crossing.
  const [homeX, homeY] = at(RUET);
  const square =
    36 * 2 ** (Math.log2(k * 1000) - Math.floor(Math.log2(k * 1000)));
  context.beginPath();
  for (let px = homeX % square; px < size.width; px += square) {
    context.moveTo(px, 0);
    context.lineTo(px, size.height);
  }
  for (let py = homeY % square; py < size.height; py += square) {
    context.moveTo(0, py);
    context.lineTo(size.width, py);
  }
  context.strokeStyle = colour("line");
  context.globalAlpha = 0.6;
  context.lineWidth = 0.5;
  context.stroke();
  context.globalAlpha = 1;

  if (shapes) {
    context.setTransform(sharp * k, 0, 0, sharp * k, sharp * left, sharp * top);
    const page = colour("page");
    const line = (path: Path2D, stroke: string, thick: number) => {
      context.strokeStyle = stroke;
      context.lineWidth = thick / k;
      context.stroke(path);
    };
    context.lineJoin = "round";
    context.fillStyle = colour("steel");
    context.fill(shapes.land);
    line(shapes.borders, page, k > 0.03 ? 1.25 : 0.75);
    context.fillStyle = colour("selected");
    context.fill(shapes.home);
    if (k > 0.08) line(shapes.rivers, page, 1.25);
    if (k > 0.12) {
      context.setLineDash([4 / k, 4 / k]);
      line(shapes.divisions, colour("line"), 1);
      context.setLineDash([]);
    }
    line(shapes.home, colour("action"), 1);
    context.setTransform(sharp, 0, 0, sharp, 0, 0);
  }

  // From RUET to each of them.
  context.strokeStyle = colour("earned");
  context.lineWidth = 1.5;
  context.lineCap = "round";
  for (const pin of pins) {
    const [toX, toY] = at(pin);
    const far = Math.hypot(toX - homeX, toY - homeY);
    if (far < 12) continue;
    context.beginPath();
    context.moveTo(homeX, homeY);
    context.quadraticCurveTo(
      (homeX + toX) / 2,
      (homeY + toY) / 2 - Math.min(far * 0.28, 160),
      toX,
      toY,
    );
    // A little more than the length of the curve, so that it always arrives.
    const length = far * 1.35;
    context.setLineDash(drawn < 1 ? [length * drawn, length] : []);
    context.stroke();
  }
  context.setLineDash([]);
  context.beginPath();
  context.arc(homeX, homeY, 5, 0, 2 * Math.PI);
  context.fillStyle = colour("earned");
  context.fill();
  context.lineWidth = 2;
  context.strokeStyle = colour("page");
  context.stroke();
}
