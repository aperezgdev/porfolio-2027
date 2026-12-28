const COLOR_VARIABLES = ["--fg", "--fg", "--muted", "--line"];
const PIECES_PER_SIDE = 90;
const PIXEL_SIZE = 4;
const GRAVITY = 1100;
const DRAG = 1.4;
const MAX_FRAME_SECONDS = 1 / 30;

interface Piece {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  size: number;
  color: string;
}

const between = (min: number, max: number) => min + Math.random() * (max - min);
const snapToPixel = (value: number) => Math.round(value / PIXEL_SIZE) * PIXEL_SIZE;

const createPiece = (
  side: -1 | 1,
  width: number,
  height: number,
  colors: readonly string[],
): Piece => ({
  x: side === -1 ? 0 : width,
  y: height * 0.8,
  velocityX: -side * between(0.15, 1.1) * Math.max(width, 500),
  velocityY: -between(0.9, 2) * height,
  size: PIXEL_SIZE * (Math.random() < 0.6 ? 2 : 1),
  color: colors[Math.floor(Math.random() * colors.length)],
});

/** Fires pixel confetti from both bottom corners and returns a function that stops it. */
export const launchConfetti = (canvas: HTMLCanvasElement) => {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  const width = innerWidth;
  const height = innerHeight;
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = width * scale;
  canvas.height = height * scale;
  context.scale(scale, scale);

  const styles = getComputedStyle(canvas);
  const colors = COLOR_VARIABLES.map((variable) => styles.getPropertyValue(variable).trim());
  let pieces = ([-1, 1] as const).flatMap((side) =>
    Array.from({ length: PIECES_PER_SIDE }, () => createPiece(side, width, height, colors)),
  );
  let previousTime = performance.now();
  let frame = 0;

  const draw = (time: number) => {
    const elapsed = Math.min(Math.max(time - previousTime, 0) / 1000, MAX_FRAME_SECONDS);
    const slowdown = Math.exp(-DRAG * elapsed);
    previousTime = time;
    context.clearRect(0, 0, width, height);

    for (const piece of pieces) {
      piece.velocityX *= slowdown;
      piece.velocityY = piece.velocityY * slowdown + GRAVITY * elapsed;
      piece.x += piece.velocityX * elapsed;
      piece.y += piece.velocityY * elapsed;
      context.fillStyle = piece.color;
      context.fillRect(snapToPixel(piece.x), snapToPixel(piece.y), piece.size, piece.size);
    }

    pieces = pieces.filter(({ y, size }) => y < height + size);
    if (pieces.length > 0) frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    context.clearRect(0, 0, width, height);
  };
};
