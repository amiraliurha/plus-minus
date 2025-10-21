import React from "react";

export default function CounterControls({ onIncrement, onDecrement }) {
  return (
    <div style={styles.controls}>
      <button style={styles.button} onClick={onDecrement}>−</button>
      <button style={styles.button} onClick={onIncrement}>+</button>
    </div>
  );
}

const styles = {
  controls: { display: "flex", justifyContent: "center", gap: 12, marginBottom: 12 },
  button: {
    width: 56,
    height: 44,
    borderRadius: 8,
    border: "1px solid #ddd",
    fontSize: 22,
    cursor: "pointer",
    userSelect: "none",
    background: "white",
  },
};