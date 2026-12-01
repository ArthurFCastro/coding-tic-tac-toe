import React from "react";
import Square from "./Square";

export default function Board({ squares, onPlay }) {
  return (
    <div className="board">
      {squares.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onPlay(index)}
        />
      ))}
    </div>
  );
}