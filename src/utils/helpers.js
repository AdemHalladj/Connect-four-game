export function isBoardFull(board) {
  return board[0].every((cell) => cell !== 0);
}

export function checkWinner(board) {
  const ROWS = 6;
  const COLUMNS = 7;

  // Check horizontal, vertical, diagonal
  const directions = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLUMNS; col++) {
      const player = board[row][col];
      if (player === 0) continue;

      for (const [dx, dy] of directions) {
        let count = 1;
        let r = row + dx;
        let c = col + dy;
        while (
          r >= 0 &&
          r < ROWS &&
          c >= 0 &&
          c < COLUMNS &&
          board[r][c] === player
        ) {
          count++;
          if (count === 4) return player;
          r += dx;
          c += dy;
        }
      }
    }
  }
  return null;
}
