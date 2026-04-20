import { Handle, Position } from '@xyflow/react';

export default function AutomatedStepNode({ data }: any) {
  return (
    <div className="bg-purple-900 border-2 border-purple-400 rounded-xl px-4 py-3 min-w-[160px] shadow-xl">
      <Handle type="target" position={Position.Top} className="!bg-purple-400" />
      <div className="text-[10px] text-purple-300 font-bold uppercase tracking-widest mb-1">Automated</div>
      <div className="text-sm font-semibold text-white">{data.label || 'Automated Step'}</div>
      {data.actionId && <div className="text-xs text-purple-300 mt-1.5">⚡ {data.actionId}</div>}
      <Handle type="source" position={Position.Bottom} className="!bg-purple-400" />
    </div>
  );
}