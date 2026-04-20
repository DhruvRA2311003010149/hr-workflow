import { Handle, Position } from '@xyflow/react';

export default function StartNode({ data }: any) {
  return (
    <div className="bg-green-900 border-2 border-green-400 rounded-xl px-4 py-3 min-w-[150px] text-center shadow-xl">
      <div className="text-[10px] text-green-300 font-bold uppercase tracking-widest mb-1">Start</div>
      <div className="text-sm font-semibold text-white">{data.label || 'Start'}</div>
      <Handle type="source" position={Position.Bottom} className="!bg-green-400" />
    </div>
  );
}