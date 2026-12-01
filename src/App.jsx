import React, { useState } from "react";
import Board from "./components/Board";

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function calculateWinner(squares) {
  for (const [a, b, c] of winningLines) {
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return squares[a];
    }
  }
  return null;
}

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every((square) => square !== null);
  const gameOver = winner || isDraw;

  function handlePlay(index) {
    if (squares[index] || gameOver) return;

    const nextSquares = [...squares];
    nextSquares[index] = xIsNext ? "X" : "O";

    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function resetGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  let status;
  if (winner) {
    status = `Jogador ${winner} venceu!`;
  } else if (isDraw) {
    status = "Empate!";
  } else {
    status = `Próximo jogador: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <main className="app">
      <div className="game-card">
        <div className="top-label">PROJETO • CODING</div>
        <h1>
          Tic<span>-</span>Tac<span>-</span>Toe
        </h1>
        <p className="subtitle">O clássico jogo da velha</p>
        <div className={`status ${winner ? "winner" : ""}`}>
          <span className="status-dot"></span>
          {status}
        </div>
        <Board squares={squares} onPlay={handlePlay} />
        <button className="reset-button" onClick={resetGame}>
          ↻ Reiniciar jogo
        </button>
        <footer>
          <span className="player-info">
            <span className="player-x">X</span> Jogador 1
          </span>
          <span className="divider"></span>
          <span className="player-info">
            <span className="player-o">O</span> Jogador 2
          </span>
        </footer>
      </div>
    </main>
  );
}