const nodeItems = [
  { type: 'startNode',         label: '▶  Start',     color: 'bg-green-900  border-green-500  hover:border-green-300'  },
  { type: 'taskNode',          label: '📋 Task',       color: 'bg-blue-900   border-blue-500   hover:border-blue-300'   },
  { type: 'approvalNode',      label: '✅ Approval',   color: 'bg-yellow-900 border-yellow-500 hover:border-yellow-300' },
  { type: 'automatedStepNode', label: '⚡ Automated',  color: 'bg-purple-900 border-purple-500 hover:border-purple-300' },
  { type: 'endNode',           label: '⏹  End',        color: 'bg-red-900    border-red-500    hover:border-red-300'    },
];

export default function Sidebar() {
  return (
    <div className="w-52 bg-gray-900 border-r border-gray-700 p-4 flex flex-col gap-3 shrink-0">
      <div className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">
        Node Types
      </div>
      {nodeItems.map(item => (
        <div
          key={item.type}
          draggable
          onDragStart={e => e.dataTransfer.setData('nodeType', item.type)}
          className={`${item.color} border-2 rounded-xl px-3 py-2.5 text-sm cursor-grab active:cursor-grabbing text-white font-medium select-none transition-colors`}
        >
          {item.label}
        </div>
      ))}
      <div className="mt-4 text-xs text-gray-500 leading-relaxed">
        Drag any node onto the canvas to build your workflow.
        <br /><br />
        Click a node to edit it. Press <kbd className="bg-gray-700 px-1 rounded">Delete</kbd> to remove.
      </div>
    </div>
  );
}