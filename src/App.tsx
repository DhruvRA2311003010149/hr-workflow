import { useCallback, useState } from 'react';
import {
  ReactFlow, addEdge, Background, Controls, MiniMap,
  useNodesState, useEdgesState, ReactFlowProvider,
} from '@xyflow/react';
import type { Connection, Node, NodeTypes } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import StartNode from './nodes/StartNode';
import TaskNode from './nodes/TaskNode';
import ApprovalNode from './nodes/ApprovalNode';
import AutomatedStepNode from './nodes/AutomatedStepNode';
import EndNode from './nodes/EndNode';
import Sidebar from './components/Sidebar';
import NodeEditPanel from './components/NodeEditPanel';
import SandboxPanel from './components/SandboxPanel';

const nodeTypes: NodeTypes = {
  startNode: StartNode,
  taskNode: TaskNode,
  approvalNode: ApprovalNode,
  automatedStepNode: AutomatedStepNode,
  endNode: EndNode,
};

let idCounter = 0;
const getId = () => `node_${idCounter++}`;

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [showSandbox, setShowSandbox] = useState(false);
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);

  const onConnect = useCallback(
    (connection: Connection) => setEdges(eds => addEdge(connection, eds)),
    [setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('nodeType');
      if (!type || !reactFlowInstance) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: Node = {
        id: getId(),
        type,
        position,
        data: { label: type.replace('Node', ' Node') },
      };
      setNodes(nds => [...nds, newNode]);
    },
    [reactFlowInstance, setNodes]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  }, []);

  const updateNodeData = (id: string, data: any) => {
    setNodes(nds => nds.map(n => n.id === id ? { ...n, data } : n));
    setSelectedNode(null);
  };

  return (
    <ReactFlowProvider>
      <div className="flex h-screen w-screen bg-gray-950 text-white overflow-hidden">

        {/* Left Sidebar */}
        <Sidebar />

        {/* Canvas */}
        <div className="flex-1 relative" onDrop={onDrop} onDragOver={onDragOver}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onInit={setReactFlowInstance}
            nodeTypes={nodeTypes}
            fitView
            deleteKeyCode="Delete"
          >
            <Background color="#374151" gap={20} />
            <Controls />
            <MiniMap nodeColor="#4f46e5" />
          </ReactFlow>

          {/* Test Workflow Button */}
          <button
            onClick={() => setShowSandbox(true)}
            className="absolute bottom-6 right-6 bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 rounded-lg text-sm font-semibold shadow-lg transition-colors"
          >
            ▶ Test Workflow
          </button>
        </div>

        {/* Right Edit Panel */}
        {selectedNode && (
          <NodeEditPanel
            node={selectedNode}
            onUpdate={updateNodeData}
            onClose={() => setSelectedNode(null)}
          />
        )}

        {/* Sandbox Modal */}
        {showSandbox && (
          <SandboxPanel
            nodes={nodes}
            edges={edges}
            onClose={() => setShowSandbox(false)}
          />
        )}
      </div>
    </ReactFlowProvider>
  );
}