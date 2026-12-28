export const REEL_WIDTH = 14;
export const REEL_HEIGHT = 18;

const BITMAPS = {
  invader: `
..#......#..
...#....#...
..########..
.##.####.##.
############
#.########.#
#.#......#.#
...##..##...`,
  robot: `
.....##.....
.....##.....
.##########.
.#........#.
##.##..##.##
##.##..##.##
.#........#.
.#.######.#.
.#........#.
.##########.
...##..##...
..########..`,
  terminal: `
############
#.#.#......#
############
#..........#
#.#........#
#..#.......#
#.#........#
#....####..#
#..........#
############`,
  bug: `
..#......#..
...#....#...
....####....
#..######..#
.##.####.##.
...######...
####.##.####
...######...
.##.####.##.
#..######..#
....####....
............`,
  coffee: `
...#..#.....
..#..#......
...#..#.....
............
.########...
.##########.
.########.#.
.########.#.
.##########.
.########...
..######....
............`,
  sparkle: `
.........#..
....#...###.
....#....#..
...###......
..#####.....
#########...
..#####.....
...###......
....#....#..
....#...###.
.........#..
............`,
};

export type SlotSymbol = keyof typeof BITMAPS;

/** Turns a bitmap into an SVG path centred inside a reel window. */
const toPath = (bitmap: string) => {
  const rows = bitmap.trim().split("\n");
  const offsetX = (REEL_WIDTH - rows[0].length) / 2;
  const offsetY = Math.floor((REEL_HEIGHT - rows.length) / 2);

  return rows
    .flatMap((row, y) =>
      [...row.matchAll(/#+/g)].map(
        ({ 0: run, index }) => `M${index + offsetX} ${y + offsetY}h${run.length}v1h-${run.length}z`,
      ),
    )
    .join("");
};

export const slotSymbols = Object.entries(BITMAPS).map(([name, bitmap]) => ({
  name: name as SlotSymbol,
  path: toPath(bitmap),
}));
