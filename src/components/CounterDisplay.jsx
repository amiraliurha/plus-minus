import React from "react";

export default function CounterDisplay({ value }) {
  return (
    <div style={styles.displayBox}>

      <div style={styles.value}>{value}</div>
    </div>
  );
}

const styles = {
  displayBox: {
    marginBottom: 16,
    padding: 12,
    borderRadius: 6,
    background: "#fafafa",
  },
  label: { margin: 0, fontSize: 13, color: "#666" },
  value: { marginTop: 6, fontSize: 36, fontWeight: "600" },
};