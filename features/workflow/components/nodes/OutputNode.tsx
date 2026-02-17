"use client";

import { Handle, Position } from "@xyflow/react";

type Props = {
  data: {
    label: string;
  };
};

export default function OutputNode({ data }: Props) {
  return (
    <div className="px-4 py-3 rounded-xl border-2 border-green-500 bg-green-50 min-w-45 text-sm shadow-md">
      <div className="font-semibold text-green-700 mb-1">OUTPUT</div>
      {/* <div className="text-gray-700">{data.label}</div> */}

      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-green-500"
      />
    </div>
  );
}
