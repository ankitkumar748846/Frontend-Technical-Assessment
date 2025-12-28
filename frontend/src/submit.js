import React, { useState } from "react";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";
import { Button, Spinner } from "@nextui-org/react";
import Modal from "./Modal";

export const SubmitButton = () => {
  const { nodes, edges } = useStore(
    (state) => ({
      nodes: state.nodes,
      edges: state.edges,
    }),
    shallow
  );

  const [modal, setModal] = useState({
    show: false,
    nodes: 0,
    edges: 0,
    isDAG: false,
    title: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(
        "https://vectorshift-assignment.onrender.com/pipelines/parse",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ nodes, edges }),
        }
      );

      const result = await response.json();

      setModal({
        show: true,
        nodes: result.num_nodes,
        edges: result.num_edges,
        isDAG: result.is_dag,
        title: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting the pipeline:", error);
      setModal({
        show: true,
        nodes: 0,
        edges: 0,
        isDAG: false,
        title: "Error",
        message: error.message || "Something went wrong.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-center fixed bottom-10 left-0 right-0">
        <Button
          onClick={handleSubmit}
          color="primary"
          size="lg"
          type="submit"
          disabled={loading}
          style={{ display: "flex", alignItems: "center", gap: "8px" }}
        >
          Submit
          {loading && <Spinner color="white" size="sm" />}
        </Button>
      </div>
      <Modal
        show={modal.show}
        onClose={() => setModal({ ...modal, show: false })}
        nodes={modal.nodes}
        edges={modal.edges}
        isDAG={modal.isDAG}
      />
    </>
  );
};
