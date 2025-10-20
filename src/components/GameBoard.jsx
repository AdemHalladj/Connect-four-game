import React, { useState, useEffect } from "react";
import { getBestMove } from "../ai/minimax";
import { checkWinner, isBoardFull } from "../utils/helpers";

const ROWS = 6;
const COLUMNS = 7;

export default function GameBoard({ onGameOver }) {
  const [board, setBoard] = useState(
    Array(ROWS)
      .fill(null)
      .map(() => Array(COLUMNS).fill(0))
  );
  const [currentPlayer, setCurrentPlayer] = useState(1); // 1 = Human, 2 = AI
  const [isThinking, setIsThinking] = useState(false);
  const [aiMove, setAiMove] = useState(null); 
  const [lastMove, setLastMove] = useState(null); 

  const handleMove = (col) => {
    if (board[0][col] !== 0) return;

    const newBoard = board.map((row) => [...row]);
    let row;
    for (row = ROWS - 1; row >= 0; row--) {
      if (newBoard[row][col] === 0) {
        newBoard[row][col] = currentPlayer;
        break;
      }
    }

    setBoard(newBoard);
    setLastMove({ row, col });
    const winner = checkWinner(newBoard);
    if (winner) {
      onGameOver(winner, { row, col });
      return;
    }
    if (isBoardFull(newBoard)) {
      onGameOver("draw");
      return;
    }

    setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
  };

  useEffect(() => {
    if (currentPlayer === 2) {
      setIsThinking(true);
      setTimeout(() => {
        const aiMove = getBestMove(board, 6); // AI depth
        if (aiMove !== null) {
          handleMove(aiMove);
          setAiMove(aiMove); 
        }
        setIsThinking(false);
      }, 2000); 
    }
  }, [board, currentPlayer]);

  return (
    <div className="game">
      {isThinking && <div className="thinking">🤖 AI is thinking...</div>}
      <div
        className="board"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${COLUMNS}, 60px)`,
          gap: "5px",
          justifyContent: "center",
        }}
      >
        {board.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              onClick={() => currentPlayer === 1 && handleMove(colIndex)}
              style={{
                width: 60,
                height: 60,
                backgroundColor:
                  cell === 0 ? "white" : cell === 1 ? "red" : "yellow",
                border: "2px solid black",
                borderRadius: "50%",
                cursor: currentPlayer === 1 ? "pointer" : "not-allowed",
                boxShadow:
                  aiMove && aiMove.row === rowIndex && aiMove.col === colIndex
                    ? "0 0 10px 2px green"
                    : "none", 
                boxShadow:
                  lastMove &&
                  lastMove.row === rowIndex &&
                  lastMove.col === colIndex
                    ? "0 0 10px 5px rgba(255, 0, 0, 0.6)"
                    : "none",
                
              }}
            ></div>
          ))
        )}
      </div>
    </div>
  );
}
