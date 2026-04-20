import { Handle, Position } from '@xyflow/react';

export default function TaskNode({ data }: any) {
  return (
    <div className="bg-blue-900 border-2 border-blue-400 rounded-xl px-4 py-3 min-w-[160px] shadow-xl">
      <Handle type="target" position={Position.Top} className="!bg-blue-400" />
      <div className="text-[10px] text-blue-300 font-bold uppercase tracking-widest mb-1">Task</div>
      <div className="text-sm font-semibold text-white">{data.label || 'Task'}</div>
      {data.assignee && <div className="text-xs text-blue-300 mt-1.5">👤 {data.assignee}</div>}
      {data.dueDate && <div className="text-xs text-blue-400 mt-0.5">📅 {data.dueDate}</div>}
      <Handle type="source" position={Position.Bottom} className="!bg-blue-400" />
    </div>
  );
}