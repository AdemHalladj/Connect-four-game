import React, { useState } from "react";
import GameBoard from "./components/GameBoard";
import "./styles.css";

export default function App() {
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState(null);
  const [resetKey, setResetKey] = useState(0);
  const [finalMove, setFinalMove] = useState(null);
  const handleGameOver = (winner, move) => {
    setGameOver(true);
    setWinner(winner);
    setFinalMove(move);
  };

  const resetGame = () => {
    setGameOver(false);
    setWinner(null);
    setFinalMove(null);
    setResetKey((prev) => prev + 1);
  };

  return (
    <div className="App">
      <h1>🎯Connect Four</h1>
      {gameOver ? (
        <div className="winner-screen">
          {winner === 2 && (
            <>
              <h2>🤖 AI Wins!</h2>
              <p>
                AI's move: Row {finalMove.row + 1}, Column {finalMove.col + 1}
              </p>
              <p>
                AI's final move: Row {finalMove.row + 1}, Column{" "}
                {finalMove.col + 1}
              </p>
            </>
          )}
          {winner === 1 && <h2 className="player-wins">🏆 You Win!</h2>}
          {winner === "draw" && <h2>🤝 It's a Draw!</h2>}
          <button className="reset-button" onClick={resetGame}>
            🔄 Play Again
          </button>
        </div>
      ) : (
        <GameBoard key={resetKey} onGameOver={handleGameOver} />
      )}
      <button className="reset-button" onClick={resetGame}>
        🔄 Reset Game
      </button>
    </div>
  );
}
