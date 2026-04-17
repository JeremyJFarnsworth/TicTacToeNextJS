"use client";

import { useState } from "react";
import Board from "@/app/components/Board";
import {
  createEmptyBoard,
  checkWinner,
  isDraw,
} from "@/app/lib/gameLogic";
import { getRandomMove } from "../app/lib/ai";

export default function Home() {
  const [board, setBoard] = useState(createEmptyBoard());
  const [player, setPlayer] = useState<"X" | "O">("X");
  const [winner, setWinner] = useState<string | null>(null);
  const [scores, setScores] = useState({ X: 0, O: 0 });
  const [vsAI, setVsAI] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);

  function handleMove(row: number, col: number, currentBoard = board, currentPlayer = player) {
    if (currentBoard[row][col] || winner) return;

    const newBoard = currentBoard.map(r => [...r]);
    newBoard[row][col] = currentPlayer;

    setBoard(newBoard);

    const win = checkWinner(newBoard);

    if (win) {
      setWinner(win);
      setScores(prev => ({
        ...prev,
        [win]: prev[win as "X" | "O"] + 1,
      }));
      return;
    }

    if (isDraw(newBoard)) {
      setWinner("Draw");
      return;
    }

    const nextPlayer = currentPlayer === "X" ? "O" : "X";
    setPlayer(nextPlayer);

    if (vsAI && nextPlayer === "O") {
      setTimeout(() => {
        const [r, c] = getRandomMove(newBoard);
        handleMove(r, c, newBoard, "O");
      }, 500);
    }
  }

  function resetGame() {
    setBoard(createEmptyBoard());
    setPlayer("X");
    setWinner(null);
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-4 p-4">
      <h1 className="text-3xl font-bold">Tic Tac Toe</h1>

      <h2 className="text-xl">
        {winner
          ? winner === "Draw"
            ? "It's a Draw!"
            : `Winner: ${winner}`
          : `Current Turn: ${player}`}
      </h2>

      <p className="text-lg">
        Score | X: {scores.X} | O: {scores.O}
      </p>

      <Board board={board} onClick={handleMove} />

      <div className="flex gap-2 flex-wrap justify-center">
        <button
          onClick={resetGame}
          className="border px-4 py-2 rounded"
        >
          New Game
        </button>

        <button
          onClick={() => setVsAI(!vsAI)}
          className="border px-4 py-2 rounded"
        >
          {vsAI ? "Disable AI" : "Play vs AI"}
        </button>

        <button
          onClick={() => setShowTutorial(true)}
          className="border px-4 py-2 rounded"
        >
          Tutorial
        </button>
      </div>

      {showTutorial && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white text-black p-6 rounded shadow-md max-w-sm text-center">
            <h2 className="text-xl font-bold mb-2">How to Play</h2>
            <p className="mb-4">
              Players take turns placing X and O.
              Get 3 in a row horizontally, vertically,
              or diagonally to win.
            </p>
            <button
              onClick={() => setShowTutorial(false)}
              className="border px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}