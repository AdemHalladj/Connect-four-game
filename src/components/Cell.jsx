import React from "react";

export default function Cell({ value, onClick }) {
  let color = "white";
  if (value === 1) color = "red";
  else if (value === 2) color = "yellow";

  return (
    <div
      className="cell"
      onClick={onClick}
      style={{ backgroundColor: color }}
    ></div>
  );
}
