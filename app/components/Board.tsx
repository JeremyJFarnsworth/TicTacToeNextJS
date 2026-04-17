"use client";

type Props = {
  board: ("X" | "O" | null)[][];
  onClick: (row: number, col: number) => void;
};

export default function Board({ board, onClick }: Props) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {board.map((row, r) =>
        row.map((cell, c) => (
          <button
            key={`${r}-${c}`}
            onClick={() => onClick(r, c)}
            className="h-24 w-24 border text-3xl font-bold rounded"
          >
            {cell}
          </button>
        ))
      )}
    </div>
  );
}