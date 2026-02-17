"use client";

import {
  addEdge,
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Connection,
  ReactFlowProvider,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";
import { useCallback, useEffect } from "react";
import { useWorkflowStore } from "@/features/workflow/store/useWorkflowStore";
import InputNode from "@/features/workflow/components/nodes/InputNode";
import LLMNode from "@/features/workflow/components/nodes/LLMNode";
import OutputNode from "@/features/workflow/components/nodes/OutputNode";
import SideBar from "@/features/workflow/components/SideBar";

const nodeTypes = {
  input: InputNode,
  llm: LLMNode,
  output: OutputNode,
};

function WorkflowCanvasInner() {
  const { nodes, edges } = useWorkflowStore();

  const [rfNodes, setRfNodes, onNodesChange] = useNodesState(nodes);
  const [rfEdges, setRfEdges, onEdgesChange] = useEdgesState(edges);

useEffect(() => {
  setRfNodes(nodes);
}, [nodes, setRfNodes]);

  useEffect(() => {
    setRfEdges(edges);
  }, [edges]);

  const onConnect = useCallback(
    (connection: Connection) => {
      setRfEdges((eds) => addEdge(connection, eds));
    },
    [setRfEdges],
  );

  return (
    <div className="flex w-full h-screen">
      {/* Sidebar */}
      <SideBar />

      {/* Canvas */}
      <div className="flex-1">
        <ReactFlow
          nodes={rfNodes}
          edges={rfEdges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
        >
          <Controls />
          <MiniMap />
          <Background />
        </ReactFlow>
      </div>
    </div>
  );
}

export default function WorkflowCanvas() {
  return (
    <ReactFlowProvider>
      <WorkflowCanvasInner />
    </ReactFlowProvider>
  );
}
