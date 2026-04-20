import { useState } from 'react';
import { simulateWorkflow } from '../api/mockApi';

export default function SandboxPanel({ nodes, edges, onClose }: any) {
  const [log, setLog] = useState<any[]>([]);
  const [ran, setRan] = useState(false);
  const [loading, setLoading] = useState(false);

  const run = async () => {
    if (nodes.length === 0) return;
    setLoading(true);
    const result = await simulateWorkflow(nodes, edges);
    setLog(result.steps);
    setRan(true);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl w-[500px] max-h-[80vh] flex flex-col shadow-2xl">
        <div className="flex justify-between items-center p-5 border-b border-gray-700">
          <div>
            <h2 className="text-white font-bold text-base">Workflow Sandbox</h2>
            <p className="text-xs text-gray-400 mt-0.5">{nodes.length} nodes · {edges.length} connections</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">✕</button>
        </div>
        <div className="p-5 flex flex-col gap-4 overflow-y-auto">
          {nodes.length === 0 && (
            <div className="text-sm text-yellow-400 bg-yellow-900/30 border border-yellow-700 rounded-lg px-4 py-3">
              ⚠️ No nodes on canvas. Add some nodes first.
            </div>
          )}
          <button onClick={run} disabled={nodes.length === 0 || loading}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors">
            {loading ? '⏳ Running...' : '▶ Run Simulation'}
          </button>
          {ran && (
            <div className="flex flex-col gap-2">
              <div className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1">Execution Log</div>
              {log.map(step => (
                <div key={step.step} className="flex items-start gap-3 bg-gray-800 rounded-xl px-4 py-3 border border-gray-700">
                  <span className="font-mono text-xs mt-0.5 font-bold text-green-400">✓ {step.step}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-white font-semibold truncate">{step.label}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{step.message}</div>
                  </div>
                  <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full shrink-0">
                    {step.type?.replace('Node', '')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}