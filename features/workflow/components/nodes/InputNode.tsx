"use client";

import { Handle, Position, type Node } from "@xyflow/react";

export type InputNodeType = Node<{
  label: string;
}>;

type Props = {
  data: {
    label: string;
  };
};

export default function InputNode({ data }: Props) {
  return (
    <div className="px-4 py-2 rounded-lg border-2 border-blue-500 bg-blue-50 min-w-45 text-sm shadow-md focus:outline-none">
      <div className="font-semibold text-blue-700 mb-1">INPUT</div>
      {/* <div className="text-gray-700">{data.label}</div> */}

      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-blue-500"
      />
    </div>
  );
}
