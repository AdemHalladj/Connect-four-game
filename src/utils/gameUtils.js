export function checkWinner(board) {
  const directions = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];

  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 7; c++) {
      const player = board[r][c];
      if (player === 0) continue;
      for (const [dr, dc] of directions) {
        if (checkDirection(board, r, c, dr, dc, player)) {
          return player;
        }
      }
    }
  }
  return null;
}

function checkDirection(board, r, c, dr, dc, player) {
  for (let i = 1; i < 4; i++) {
    const nr = r + dr * i;
    const nc = c + dc * i;
    if (nr < 0 || nr >= 6 || nc < 0 || nc >= 7 || board[nr][nc] !== player) {
      return false;
    }
  }
  return true;
}

export function checkDraw(board) {
  return board.every((row) => row.every((cell) => cell !== 0));
}
