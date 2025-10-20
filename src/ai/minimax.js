import { checkWinner, isBoardFull } from "../utils/helpers";

const ROWS = 6;
const COLUMNS = 7;
const AI_PLAYER = 2;
const HUMAN_PLAYER = 1;

export function getBestMove(board, depth) {
  let bestScore = -Infinity;
  let bestMove = null;
  const startTime = Date.now();
  const minTime = 700;
  const maxTime = 800;

  let elapsedTime = 0;

  while (elapsedTime > minTime) {
    for (let col = 0; col < COLUMNS; col++) {
      if (board[0][col] === 0) {
        const tempBoard = board.map((row) => [...row]);
        makeMove(tempBoard, col, AI_PLAYER);

        const score = minimax(tempBoard, depth - 1, -Infinity, Infinity, false);

        if (score > bestScore) {
          bestScore = score;
          bestMove = col;
        }
      }
    }

    elapsedTime = Date.now() - startTime; 
  }

  while (elapsedTime < maxTime) {
    for (let col = 0; col < COLUMNS; col++) {
      if (board[0][col] === 0) {
        const tempBoard = board.map((row) => [...row]);
        makeMove(tempBoard, col, AI_PLAYER);

        const score = minimax(tempBoard, depth - 1, -Infinity, Infinity, false);

        if (score > bestScore) {
          bestScore = score;
          bestMove = col;
        }
      }
    }

    elapsedTime = Date.now() - startTime; 
  }

  return bestMove;
}

function minimax(board, depth, alpha, beta, isMaximizing) {
  const winner = checkWinner(board);
  if (depth === 0 || winner || isBoardFull(board)) {
    return evaluateBoard(board);
  }

  if (isMaximizing) {
    let maxEval = -Infinity;
    for (let col = 0; col < COLUMNS; col++) {
      if (board[0][col] === 0) {
        const tempBoard = board.map((row) => [...row]);
        makeMove(tempBoard, col, AI_PLAYER);
        const score = minimax(tempBoard, depth - 1, alpha, beta, false);
        maxEval = Math.max(maxEval, score);
        alpha = Math.max(alpha, score);
        if (beta <= alpha) break;
      }
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (let col = 0; col < COLUMNS; col++) {
      if (board[0][col] === 0) {
        const tempBoard = board.map((row) => [...row]);
        makeMove(tempBoard, col, HUMAN_PLAYER);
        const score = minimax(tempBoard, depth - 1, alpha, beta, true);
        minEval = Math.min(minEval, score);
        beta = Math.min(beta, score);
        if (beta <= alpha) break;
      }
    }
    return minEval;
  }
}

function makeMove(board, col, player) {
  for (let row = ROWS - 1; row >= 0; row--) {
    if (board[row][col] === 0) {
      board[row][col] = player;
      break;
    }
  }
}

function evaluateBoard(board) {
  let score = 0;

  const centerArray = board.map((row) => row[Math.floor(COLUMNS / 2)]);
  const centerCount = centerArray.filter((cell) => cell === AI_PLAYER).length;
  score += centerCount * 3;

  score += scoreLines(board, AI_PLAYER);
  score -= scoreLines(board, HUMAN_PLAYER) * 1.5; 

  return score;
}

function scoreLines(board, player) {
  let score = 0;

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLUMNS - 3; col++) {
      const window = [
        board[row][col],
        board[row][col + 1],
        board[row][col + 2],
        board[row][col + 3],
      ];
      score += evaluateWindow(window, player);
    }
  }

  for (let col = 0; col < COLUMNS; col++) {
    for (let row = 0; row < ROWS - 3; row++) {
      const window = [
        board[row][col],
        board[row + 1][col],
        board[row + 2][col],
        board[row + 3][col],
      ];
      score += evaluateWindow(window, player);
    }
  }

  for (let row = 0; row < ROWS - 3; row++) {
    for (let col = 0; col < COLUMNS - 3; col++) {
      const window = [
        board[row][col],
        board[row + 1][col + 1],
        board[row + 2][col + 2],
        board[row + 3][col + 3],
      ];
      score += evaluateWindow(window, player);
    }
  }

  for (let row = 3; row < ROWS; row++) {
    for (let col = 0; col < COLUMNS - 3; col++) {
      const window = [
        board[row][col],
        board[row - 1][col + 1],
        board[row - 2][col + 2],
        board[row - 3][col + 3],
      ];
      score += evaluateWindow(window, player);
    }
  }

  return score;
}

function evaluateWindow(window, player) {
  const opponent = player === AI_PLAYER ? HUMAN_PLAYER : AI_PLAYER;
  let score = 0;
  const countPlayer = window.filter((cell) => cell === player).length;
  const countOpponent = window.filter((cell) => cell === opponent).length;
  const countEmpty = window.filter((cell) => cell === 0).length;

  if (countPlayer === 4) {
    score += 100;
  } else if (countPlayer === 3 && countEmpty === 1) {
    score += 10;
  } else if (countPlayer === 2 && countEmpty === 2) {
    score += 5;
  }

  if (countOpponent === 3 && countEmpty === 1) {
    score -= 8;
  }

  return score;
}
