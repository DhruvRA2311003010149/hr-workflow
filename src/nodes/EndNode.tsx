import { Handle, Position } from '@xyflow/react';

export default function EndNode({ data }: any) {
  return (
    <div className="bg-red-900 border-2 border-red-400 rounded-xl px-4 py-3 min-w-[150px] text-center shadow-xl">
      <Handle type="target" position={Position.Top} className="!bg-red-400" />
      <div className="text-[10px] text-red-300 font-bold uppercase tracking-widest mb-1">End</div>
      <div className="text-sm font-semibold text-white">{data.endMessage || data.label || 'End'}</div>
    </div>
  );
}