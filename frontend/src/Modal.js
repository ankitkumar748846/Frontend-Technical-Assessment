import React from "react";

const Modal = ({ show, onClose, nodes, edges, isDAG }) => {
  if (!show) return null;

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      background: "rgba(0,0,0,0.3)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000
    }}>
      <div style={{
        background: "#fff",
        padding: "32px 28px 24px 28px",
        borderRadius: "16px",
        minWidth: 320,
        maxWidth: 400,
        boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}>
        <h2 style={{ marginBottom: 18, color: "#2563eb", fontWeight: 700, fontSize: 22 }}>Submission Result</h2>
        <div style={{ marginBottom: 24, width: "100%" }}>
          <p style={{ margin: "8px 0", fontSize: 16 }}><strong>Nodes:</strong> {nodes}</p>
          <p style={{ margin: "8px 0", fontSize: 16 }}><strong>Edges:</strong> {edges}</p>
          <p style={{ margin: "8px 0", fontSize: 16 }}><strong>Is DAG:</strong> <span style={{ color: isDAG ? "#22c55e" : "#ef4444", fontWeight: 600 }}>{isDAG ? "Yes" : "No"}</span></p>
        </div>
        <button
          onClick={onClose}
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "10px 28px",
            fontSize: 16,
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 2px 8px rgba(37,99,235,0.08)",
            transition: "background 0.2s"
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default Modal;