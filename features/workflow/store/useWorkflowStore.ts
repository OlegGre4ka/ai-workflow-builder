import { create } from "zustand";
import { Node, Edge } from "@xyflow/react";
import { nanoid } from "nanoid";

type NodeType = "input" | "llm" | "output";

interface WorkflowState {
  nodes: Node[];
  edges: Edge[];

  addNode: (type: NodeType) => void;
  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: Edge[]) => void;
}

export const useWorkflowStore = create<WorkflowState>((set) => ({
  nodes: [],
  edges: [],

 addNode: (type) =>
  set((state) => {
    const offset = state.nodes.length * 100;

    const newNode = {
      id: nanoid(),
      type,
      position: { x: 100, y: 100 + offset,},
      data: { label: type.toUpperCase() },
    };

    const newEdges =
      state.nodes.length > 0
        ? [
            ...state.edges,
            {
              id: nanoid(),
              source: state.nodes[state.nodes.length - 1].id,
              target: newNode.id,
            },
          ]
        : state.edges;

    return {
      nodes: [...state.nodes, newNode],
      edges: newEdges,
    };
  }),

  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
}));
