export function getRandomMove(
  board: ("X" | "O" | null)[][]
): [number, number] {
  const empty: [number, number][] = [];

  board.forEach((row, r) => {
    row.forEach((cell, c) => {
      if (cell === null) {
        empty.push([r, c]);
      }
    });
  });

  return empty[Math.floor(Math.random() * empty.length)];
}