import { useState, useEffect } from 'react';
import { getAutomations } from '../api/mockApi';

export default function NodeEditPanel({ node, onUpdate, onClose }: any) {
  const [data, setData] = useState<any>({ ...node.data });
  const [automations, setAutomations] = useState<any[]>([]);

  useEffect(() => {
    setData({ ...node.data });
    if (node.type === 'automatedStepNode') {
      getAutomations().then(setAutomations);
    }
  }, [node.id]);

  const set = (key: string, val: any) =>
    setData((d: any) => ({ ...d, [key]: val }));

  const save = () => onUpdate(node.id, data);

  const inputCls = "bg-gray-800 text-white rounded-lg px-3 py-2 text-sm border border-gray-600 focus:border-indigo-500 focus:outline-none w-full";
  const labelCls = "flex flex-col gap-1 text-xs text-gray-400 font-medium";

  return (
    <div className="w-80 bg-gray-900 border-l border-gray-700 p-5 overflow-y-auto flex flex-col gap-4 shrink-0">
      <div className="flex justify-between items-center">
        <h2 className="text-sm font-bold text-white uppercase tracking-wide">✏️ Edit Node</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white text-xl leading-none">✕</button>
      </div>
      <div className="text-xs text-indigo-400 font-semibold uppercase">
        {node.type.replace('Node', '')}
      </div>

      <label className={labelCls}>
        Label
        <input className={inputCls} value={data.label || ''}
          onChange={e => set('label', e.target.value)} />
      </label>

      {node.type === 'taskNode' && <>
        <label className={labelCls}>Description
          <textarea className={inputCls} rows={3} value={data.description || ''}
            onChange={e => set('description', e.target.value)} />
        </label>
        <label className={labelCls}>Assignee
          <input className={inputCls} value={data.assignee || ''}
            onChange={e => set('assignee', e.target.value)} />
        </label>
        <label className={labelCls}>Due Date
          <input type="date" className={inputCls} value={data.dueDate || ''}
            onChange={e => set('dueDate', e.target.value)} />
        </label>
      </>}

      {node.type === 'approvalNode' && <>
        <label className={labelCls}>Approver Role
          <select className={inputCls} value={data.approverRole || ''}
            onChange={e => set('approverRole', e.target.value)}>
            <option value="">Select role</option>
            <option>Manager</option>
            <option>HRBP</option>
            <option>Director</option>
          </select>
        </label>
        <label className={labelCls}>Auto-approve threshold (%)
          <input type="number" min={0} max={100} className={inputCls}
            value={data.autoApproveThreshold || 0}
            onChange={e => set('autoApproveThreshold', +e.target.value)} />
        </label>
      </>}

      {node.type === 'automatedStepNode' && <>
        <label className={labelCls}>Action
          <select className={inputCls} value={data.actionId || ''}
            onChange={e => set('actionId', e.target.value)}>
            <option value="">Select action</option>
            {automations.map(a => (
              <option key={a.id} value={a.id}>{a.label}</option>
            ))}
          </select>
        </label>
        {automations.find(a => a.id === data.actionId)?.params.map((p: string) => (
          <label key={p} className={labelCls}>{p}
            <input className={inputCls}
              value={data.actionParams?.[p] || ''}
              onChange={e => set('actionParams', { ...data.actionParams, [p]: e.target.value })} />
          </label>
        ))}
      </>}

      {node.type === 'endNode' && <>
        <label className={labelCls}>End Message
          <input className={inputCls} value={data.endMessage || ''}
            onChange={e => set('endMessage', e.target.value)} />
        </label>
        <label className="flex items-center gap-2 text-xs text-gray-400 font-medium cursor-pointer">
          <input type="checkbox" checked={data.showSummary || false}
            onChange={e => set('showSummary', e.target.checked)}
            className="accent-indigo-500 w-4 h-4" />
          Show summary on completion
        </label>
      </>}

      <button onClick={save}
        className="mt-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors">
        Save Changes
      </button>
    </div>
  );
}