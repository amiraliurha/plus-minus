import React, { useState } from "react";
import CounterDisplay from "./components/CounterDisplay";
import CounterControls from "./components/CounterControls";

export default function App() {
  const [count, setCount] = useState(0);
  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);

  return (
    <>
      <div style={styles.page}>
        <CounterDisplay value={count} />
        <CounterControls onIncrement={increment} onDecrement={decrement} />
      </div>
    </>
  );
}

const styles = {
  page: {
    fontFamily: "Tahoma, Arial, sans-serif",
    maxWidth: 400,
    margin: "40px auto",
    padding: 20,
    borderRadius: 8,
    boxShadow: "0 6px 18px rgba(0, 0, 0, 0.08)",
    textAlign: "center",
  },
  title: { margin: "0 0 18px 0", fontSize: 20 },
};