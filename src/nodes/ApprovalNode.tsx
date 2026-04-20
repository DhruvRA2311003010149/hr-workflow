import { Handle, Position } from '@xyflow/react';

export default function ApprovalNode({ data }: any) {
  return (
    <div className="bg-yellow-900 border-2 border-yellow-400 rounded-xl px-4 py-3 min-w-[160px] shadow-xl">
      <Handle type="target" position={Position.Top} className="!bg-yellow-400" />
      <div className="text-[10px] text-yellow-300 font-bold uppercase tracking-widest mb-1">Approval</div>
      <div className="text-sm font-semibold text-white">{data.label || 'Approval'}</div>
      {data.approverRole && <div className="text-xs text-yellow-300 mt-1.5">🔑 {data.approverRole}</div>}
      <Handle type="source" position={Position.Bottom} className="!bg-yellow-400" />
    </div>
  );
}