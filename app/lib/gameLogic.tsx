export function createEmptyBoard(): ("X" | "O" | null)[][] {
  return Array(3)
    .fill(null)
    .map(() => Array(3).fill(null));
}

export function checkWinner(
  board: ("X" | "O" | null)[][]
): "X" | "O" | null {
  const lines = [
    ...board,

    [board[0][0], board[1][0], board[2][0]],
    [board[0][1], board[1][1], board[2][1]],
    [board[0][2], board[1][2], board[2][2]],

    [board[0][0], board[1][1], board[2][2]],
    [board[0][2], board[1][1], board[2][0]],
  ];

  for (let line of lines) {
    if (line[0] && line.every(cell => cell === line[0])) {
      return line[0];
    }
  }

  return null;
}

export function isDraw(
  board: ("X" | "O" | null)[][]
): boolean {
  return board.flat().every(cell => cell !== null);
}