"use client";

import { Handle, Position } from "@xyflow/react";

type Props = {
  data: {
    label: string;
  };
};

export default function LLMNode({ data }: Props) {
  return (
    <div className="px-4 py-3 rounded-xl border-2 border-purple-500 bg-purple-50 min-w-50 text-sm shadow-md">
      <div className="font-semibold text-purple-700 mb-1">LLM</div>
      {/* <div className="text-gray-700">{data.label}</div> */}

      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-purple-500"
      />

      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-purple-500"
      />
    </div>
  );
}
