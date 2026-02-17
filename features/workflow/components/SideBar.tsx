"use client";

import { useReactFlow } from "@xyflow/react";

import "@xyflow/react/dist/style.css";
import { useWorkflowStore } from "@/features/workflow/store/useWorkflowStore";
import { getLayoutedElements } from "@/features/workflow/lib/elk-layout";
import { Separator } from "@/components/ui/separator";

const SideBar = () => {
  const { fitView } = useReactFlow();
  const { nodes, edges, addNode, setNodes } = useWorkflowStore();

  const hasInput = nodes.some((n) => n.type === "input");
  const hasOutput = nodes.some((n) => n.type === "output");

  const handleAutoLayout = async () => {
    const { nodes: layoutedNodes } = await getLayoutedElements(nodes, edges);

    setNodes(layoutedNodes);

    setTimeout(() => {
      fitView({ padding: 0.2 });
    }, 0);
  };

  return (
    <div className="w-64 border-r bg-white p-4">
      <div className="flex flex-col">
        <h1 className="text-lg font-bold mb-6">Workflow Builder</h1>

        <h2 className="font-semibold mb-4">Nodes</h2>
        <div className="flex flex-col space-y-2">
          <button
            onClick={() => addNode("input")}
            className="workflow-btn bg-blue-500"
            disabled={hasInput}
          >
            Add Input
          </button>

          <button
            onClick={() => addNode("llm")}
            className="workflow-btn bg-purple-500"
            disabled={!hasInput || hasOutput}
          >
            Add LLM
          </button>

          <button
            onClick={() => addNode("output")}
            className="workflow-btn bg-green-500"
            disabled={!hasInput || hasOutput}
          >
            Add Output
          </button>

          <Separator className="my-4" />

          <button onClick={handleAutoLayout} className="workflow-btn bg-black">
            Auto Layout
          </button>

          <button
            onClick={() => {
              setNodes([]);
            }}
            className="workflow-btn bg-red-500"
          >
            Reset Canvas
          </button>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
