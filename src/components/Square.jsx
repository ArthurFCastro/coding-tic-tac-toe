import React from "react";
export default function Square({ value, onClick }) {
  return (
    <button
      className={`square ${value ? `square-${value.toLowerCase()}` : ""}`}
      onClick={onClick}
      aria-label={value ? `Casa ${value}` : "Casa vazia"}
    >
      {value}
    </button>
  );
}